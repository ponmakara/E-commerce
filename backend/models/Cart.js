const pool = require('../config/database');

class Cart {
  static async findByUserId(userId) {
    const query = `
      SELECT ci.*, p.name, p.description, p.price, p.category, p.image, p.brand,
             p.count_in_stock, p.rating, p.num_reviews, p.featured, p.created_at AS product_created_at,
             p.updated_at AS product_updated_at
      FROM cart_items ci
      JOIN products p ON ci.product_id = p.id
      WHERE ci.user_id = ?
    `;
    
    const [rows] = await pool.execute(query, [userId]);
    
    return {
      user: userId,
      items: rows.map((row) => ({
        id: row.id,
        product_id: row.product_id,
        user_id: row.user_id,
        quantity: row.quantity,
        created_at: row.created_at,
        updated_at: row.updated_at,
        product: {
          id: row.product_id,
          name: row.name,
          description: row.description,
          price: row.price,
          category: row.category,
          image: row.image,
          brand: row.brand,
          count_in_stock: row.count_in_stock,
          rating: row.rating,
          num_reviews: row.num_reviews,
          featured: row.featured,
          created_at: row.product_created_at,
          updated_at: row.product_updated_at,
        },
      })),
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  static async addItem(userId, productId, quantity) {
    const connection = await pool.getConnection();
    try {
      await connection.beginTransaction();

      // Check if product exists and has sufficient stock
      const [productRows] = await connection.execute(
        'SELECT count_in_stock FROM products WHERE id = ?',
        [productId]
      );
      
      if (productRows.length === 0) {
        throw new Error('Product not found');
      }
      
      if (productRows[0].count_in_stock < quantity) {
        throw new Error('Insufficient stock');
      }

      // Check if item already exists in cart
      const [existingItem] = await connection.execute(
        'SELECT quantity FROM cart_items WHERE user_id = ? AND product_id = ?',
        [userId, productId]
      );

      if (existingItem.length > 0) {
        // Update quantity
        const newQuantity = existingItem[0].quantity + quantity;
        if (productRows[0].count_in_stock < newQuantity) {
          throw new Error('Insufficient stock');
        }
        
        await connection.execute(
          'UPDATE cart_items SET quantity = ?, updated_at = NOW() WHERE user_id = ? AND product_id = ?',
          [newQuantity, userId, productId]
        );
      } else {
        // Add new item
        await connection.execute(
          'INSERT INTO cart_items (user_id, product_id, quantity, created_at, updated_at) VALUES (?, ?, ?, NOW(), NOW())',
          [userId, productId, quantity]
        );
      }

      await connection.commit();
      return await this.findByUserId(userId);
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  }

  static async updateItemQuantity(userId, productId, quantity) {
    if (quantity === 0) {
      return await this.removeItem(userId, productId);
    }

    // Check stock
    const [productRows] = await pool.execute(
      'SELECT count_in_stock FROM products WHERE id = ?',
      [productId]
    );
    
    if (productRows.length === 0) {
      throw new Error('Product not found');
    }
    
    if (productRows[0].count_in_stock < quantity) {
      throw new Error('Insufficient stock');
    }

    const query = `
      UPDATE cart_items 
      SET quantity = ?, updated_at = NOW() 
      WHERE user_id = ? AND product_id = ?
    `;
    
    await pool.execute(query, [quantity, userId, productId]);
    return await this.findByUserId(userId);
  }

  static async removeItem(userId, productId) {
    const query = 'DELETE FROM cart_items WHERE user_id = ? AND product_id = ?';
    await pool.execute(query, [userId, productId]);
    return await this.findByUserId(userId);
  }

  static async clear(userId) {
    const query = 'DELETE FROM cart_items WHERE user_id = ?';
    await pool.execute(query, [userId]);
  }
}

module.exports = Cart;
