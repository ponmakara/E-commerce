const pool = require('../config/database');

class Order {
  static async create(orderData) {
    const {
      user_id,
      orderItems,
      shippingAddress,
      paymentMethod = 'paypal',
      itemsPrice,
      taxPrice,
      shippingPrice,
      totalPrice
    } = orderData;

    const connection = await pool.getConnection();
    try {
      await connection.beginTransaction();

      // Create order
      const orderQuery = `
        INSERT INTO orders (
          user_id, payment_method, items_price, tax_price, shipping_price, 
          total_price, is_paid, is_delivered, status, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, false, false, 'pending', NOW())
      `;
      
      const [orderResult] = await connection.execute(orderQuery, [
        user_id, paymentMethod, itemsPrice, taxPrice, shippingPrice, totalPrice
      ]);
      
      const orderId = orderResult.insertId;

      // Create shipping address
      const addressQuery = `
        INSERT INTO shipping_addresses (
          order_id, address, city, postal_code, country
        ) VALUES (?, ?, ?, ?, ?)
      `;
      
      await connection.execute(addressQuery, [
        orderId, shippingAddress.address, shippingAddress.city, 
        shippingAddress.postalCode, shippingAddress.country
      ]);

      // Create order items
      for (const item of orderItems) {
        const [productRows] = await connection.execute(
          'SELECT count_in_stock FROM products WHERE id = ?',
          [item.product]
        );

        if (productRows.length === 0) {
          throw new Error(`Product ${item.product} not found`);
        }

        if (productRows[0].count_in_stock < item.quantity) {
          throw new Error(`Insufficient stock for ${item.name}`);
        }

        const itemQuery = `
          INSERT INTO order_items (
            order_id, product_id, name, quantity, price, image
          ) VALUES (?, ?, ?, ?, ?, ?)
        `;
        
        await connection.execute(itemQuery, [
          orderId, item.product, item.name, item.quantity, item.price, item.image
        ]);

        await connection.execute(
          'UPDATE products SET count_in_stock = count_in_stock - ?, updated_at = NOW() WHERE id = ?',
          [item.quantity, item.product]
        );
      }

      await connection.commit();
      return await this.findById(orderId);
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  }

  static async findById(id) {
    const query = `
      SELECT o.*, u.name as user_name, u.email as user_email,
             sa.address, sa.city, sa.postal_code, sa.country
      FROM orders o
      JOIN users u ON o.user_id = u.id
      LEFT JOIN shipping_addresses sa ON o.id = sa.order_id
      WHERE o.id = ?
    `;
    
    const [rows] = await pool.execute(query, [id]);
    const order = rows[0] || null;

    if (order) {
      // Get order items
      const itemsQuery = `
        SELECT * FROM order_items WHERE order_id = ?
      `;
      const [items] = await pool.execute(itemsQuery, [id]);
      order.orderItems = items;
    }

    return order;
  }

  static async findByUserId(userId) {
    const query = `
      SELECT o.*, sa.address, sa.city, sa.postal_code, sa.country
      FROM orders o
      LEFT JOIN shipping_addresses sa ON o.id = sa.order_id
      WHERE o.user_id = ?
      ORDER BY o.created_at DESC
    `;
    
    const [rows] = await pool.execute(query, [userId]);
    
    // Get items for each order
    for (const order of rows) {
      const itemsQuery = `
        SELECT * FROM order_items WHERE order_id = ?
      `;
      const [items] = await pool.execute(itemsQuery, [order.id]);
      order.orderItems = items;
    }

    return rows;
  }

  static async findAll() {
    const query = `
      SELECT o.*, u.name as user_name, u.email as user_email,
             sa.address, sa.city, sa.postal_code, sa.country
      FROM orders o
      JOIN users u ON o.user_id = u.id
      LEFT JOIN shipping_addresses sa ON o.id = sa.order_id
      ORDER BY o.created_at DESC
    `;
    
    const [rows] = await pool.execute(query);
    
    // Get items for each order
    for (const order of rows) {
      const itemsQuery = `
        SELECT * FROM order_items WHERE order_id = ?
      `;
      const [items] = await pool.execute(itemsQuery, [order.id]);
      order.orderItems = items;
    }

    return rows;
  }

  static async updatePaymentStatus(id, paymentData) {
    const { id: paymentId, status, update_time, email_address } = paymentData;
    
    const query = `
      UPDATE orders 
      SET is_paid = true, paid_at = NOW(), payment_result = ?
      WHERE id = ?
    `;
    
    const paymentResult = JSON.stringify({ id: paymentId, status, update_time, email_address });
    await pool.execute(query, [paymentResult, id]);
    
    return await this.findById(id);
  }

  static async updateDeliveryStatus(id) {
    const query = `
      UPDATE orders 
      SET is_delivered = true, delivered_at = NOW(), status = 'delivered'
      WHERE id = ?
    `;
    
    await pool.execute(query, [id]);
    return await this.findById(id);
  }

  static async updateStatus(id, status) {
    const query = `
      UPDATE orders 
      SET status = ?
      WHERE id = ?
    `;
    
    await pool.execute(query, [status, id]);
    
    if (status === 'delivered') {
      await this.updateDeliveryStatus(id);
    }
    
    return await this.findById(id);
  }
}

module.exports = Order;
