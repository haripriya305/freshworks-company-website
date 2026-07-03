const { pool } = require('../config/db');

const Ticket = {
  async count(statusList = null) {
    if (statusList) {
      const placeholders = statusList.map(() => '?').join(', ');
      const [rows] = await pool.query(
        `SELECT COUNT(*) AS count FROM tickets WHERE status IN (${placeholders})`,
        statusList
      );
      return rows[0].count;
    }
    const [rows] = await pool.query('SELECT COUNT(*) AS count FROM tickets');
    return rows[0].count;
  },

  async findRecent(limit = 20) {
    const [rows] = await pool.query(
      'SELECT * FROM tickets ORDER BY updated_at DESC LIMIT ?',
      [limit]
    );
    return rows;
  },

  async create({ customer, subject, status = 'Open', channel = 'email', assignedTo = null }) {
    const [result] = await pool.query(
      'INSERT INTO tickets (customer, subject, status, channel, assigned_to) VALUES (?, ?, ?, ?, ?)',
      [customer, subject, status, channel, assignedTo]
    );
    return { id: result.insertId, customer, subject, status, channel };
  },

  async deleteAll() {
    await pool.query('DELETE FROM tickets');
  }
};

module.exports = Ticket;
