const pool = require('../config/database');

class Product {
  static async create(productData) {
    const { name, description, price, category, image = '', brand = '', countInStock = 0, rating = 0, numReviews = 0, featured = false } = productData;
    
    const query = `
      INSERT INTO products (name, description, price, category, image, brand, count_in_stock, rating, num_reviews, featured, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())
    `;
    
    const [result] = await pool.execute(query, [name, description, price, category, image, brand, countInStock, rating, numReviews, featured]);
    return await this.findById(result.insertId);
  }

  static async findById(id) {
    const query = 'SELECT * FROM products WHERE id = ?';
    const [rows] = await pool.execute(query, [id]);
    const product = rows[0] || null;

    if (product) {
      try {
        // Variants are optional. If the table is not available yet, we still want
        // product details to render instead of failing the entire request.
        const variantsQuery = 'SELECT * FROM product_variants WHERE product_id = ?';
        const [variants] = await pool.execute(variantsQuery, [id]);
        product.variants = variants;
      } catch (error) {
        const isMissingVariantsTable =
          error && (
            error.code === 'ER_NO_SUCH_TABLE' ||
            (typeof error.message === 'string' && error.message.includes('product_variants'))
          );

        if (!isMissingVariantsTable) {
          throw error;
        }

        product.variants = [];
      }
    }

    return product;
  }

  static async findAll(page = 1, limit = 12, keyword = '', category = '') {
    let whereClause = 'WHERE 1=1';
    let params = [];
    const safePage = Math.max(Number(page) || 1, 1);
    const safeLimit = Math.max(Number(limit) || 12, 1);
    
    if (keyword) {
      whereClause += ' AND name LIKE ?';
      params.push(`%${keyword}%`);
    }
    
    if (category) {
      whereClause += ' AND category = ?';
      params.push(category);
    }
    
    const offset = (safePage - 1) * safeLimit;
    
    // Get count
    const countQuery = `SELECT COUNT(*) as total FROM products ${whereClause}`;
    const [countResult] = await pool.execute(countQuery, params);
    const total = countResult[0].total;
    
    // Get products
    const query = `
      SELECT * FROM products 
      ${whereClause} 
      ORDER BY created_at DESC 
      LIMIT ? OFFSET ?
    `;
    
    const [rows] = await pool.execute(query, [...params, safeLimit, offset]);
    
    return {
      products: rows,
      page: safePage,
      pages: Math.ceil(total / safeLimit),
      total
    };
  }

  static async findFeatured() {
    const query = 'SELECT * FROM products WHERE featured = true LIMIT 8';
    const [rows] = await pool.execute(query);
    return rows;
  }

  static async findCategories() {
    const query = `
      SELECT category, COUNT(*) AS product_count
      FROM products
      GROUP BY category
      ORDER BY category ASC
    `;
    const [rows] = await pool.execute(query);
    return rows;
  }

  static async findTopRated() {
    const query = 'SELECT * FROM products ORDER BY rating DESC, num_reviews DESC LIMIT 4';
    const [rows] = await pool.execute(query);
    return rows;
  }

  static async update(id, productData) {
    const { name, description, price, category, image, brand, countInStock, rating, numReviews, featured } = productData;
    
    const query = `
      UPDATE products 
      SET name = ?, description = ?, price = ?, category = ?, image = ?, brand = ?, 
          count_in_stock = ?, rating = ?, num_reviews = ?, featured = ?, updated_at = NOW()
      WHERE id = ?
    `;
    
    await pool.execute(query, [name, description, price, category, image, brand, countInStock, rating, numReviews, featured, id]);
    return await this.findById(id);
  }

  static async delete(id) {
    const query = 'DELETE FROM products WHERE id = ?';
    await pool.execute(query, [id]);
  }
}

module.exports = Product;
