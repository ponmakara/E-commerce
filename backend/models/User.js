const bcrypt = require('bcryptjs');
const pool = require('../config/database');

class User {
  static async create(userData) {
    const { name, email, password, role = 'user', avatar = '' } = userData;
    
    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    
    const query = `
      INSERT INTO users (name, email, password, role, avatar, created_at)
      VALUES (?, ?, ?, ?, ?, NOW())
    `;
    
    try {
      const [result] = await pool.execute(query, [name, email, hashedPassword, role, avatar]);
      return await this.findById(result.insertId);
    } catch (error) {
      if (error.code === 'ER_DUP_ENTRY') {
        throw new Error('User already exists');
      }
      throw error;
    }
  }

  static async findById(id) {
    const query = 'SELECT id, name, email, role, avatar, created_at FROM users WHERE id = ?';
    const [rows] = await pool.execute(query, [id]);
    return rows[0] || null;
  }

  static async findByEmail(email) {
    const query = 'SELECT * FROM users WHERE email = ?';
    const [rows] = await pool.execute(query, [email]);
    return rows[0] || null;
  }

  static async findAll() {
    const query = 'SELECT id, name, email, role, avatar, created_at FROM users ORDER BY created_at DESC';
    const [rows] = await pool.execute(query);
    return rows;
  }

  static async update(id, userData) {
    const { name, email, role, avatar } = userData;
    const query = `
      UPDATE users 
      SET name = ?, email = ?, role = ?, avatar = ?
      WHERE id = ?
    `;
    
    await pool.execute(query, [name, email, role, avatar, id]);
    return await this.findById(id);
  }

  static async delete(id) {
    const query = 'DELETE FROM users WHERE id = ?';
    await pool.execute(query, [id]);
  }

  static async matchPassword(plainPassword, hashedPassword) {
    return await bcrypt.compare(plainPassword, hashedPassword);
  }
}

module.exports = User;
