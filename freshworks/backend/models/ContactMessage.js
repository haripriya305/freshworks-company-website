const { pool } = require('../config/db');

const ContactMessage = {
  async findAll() {
    const [rows] = await pool.query('SELECT * FROM contact_messages ORDER BY created_at DESC');
    return rows;
  },

  async create({ name, email, subject, message }) {
    const [result] = await pool.query(
      'INSERT INTO contact_messages (name, email, subject, message) VALUES (?, ?, ?, ?)',
      [name, email, subject, message]
    );
    return { id: result.insertId, name, email, subject, message, status: 'new' };
  }
};

module.exports = ContactMessage;
