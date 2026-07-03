const { pool } = require('../config/db');

const BlogPost = {
  async findAll() {
    const [rows] = await pool.query('SELECT * FROM blog_posts ORDER BY post_date DESC');
    return rows;
  },

  async findBySlug(slug) {
    const [rows] = await pool.query('SELECT * FROM blog_posts WHERE slug = ? LIMIT 1', [slug]);
    return rows[0] || null;
  },

  async create({ slug, title, excerpt, body = '', tag = 'General', author = 'FreshWorks Team', date }) {
    const [result] = await pool.query(
      'INSERT INTO blog_posts (slug, title, excerpt, body, tag, author, post_date) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [slug, title, excerpt, body, tag, author, date || new Date()]
    );
    return this.findBySlug(slug);
  },

  async deleteAll() {
    await pool.query('DELETE FROM blog_posts');
  }
};

module.exports = BlogPost;
