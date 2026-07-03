/* ===========================================================
   FreshWorks — Database seed script
   Run with: npm run seed
   Populates MySQL with demo admin/agent users, blog posts,
   and sample tickets so the dashboard isn't empty on first run.
   Make sure schema.sql has been run first to create the tables.
=========================================================== */
require('dotenv').config();
const { pool, connectDB } = require('../config/db');
const User = require('../models/User');
const BlogPost = require('../models/BlogPost');
const Ticket = require('../models/Ticket');

const users = [
  { name: 'Haripriya B.', email: 'admin@freshworks-demo.com', password: 'Admin@123', role: 'admin' },
  { name: 'Dev Sharma', email: 'dev@freshworks-demo.com', password: 'Agent@123', role: 'agent' },
  { name: 'Lena Ortiz', email: 'lena@freshworks-demo.com', password: 'Agent@123', role: 'agent' }
];

const posts = [
  {
    slug: 'first-response-time',
    title: 'Why first response time matters more than resolution time',
    date: new Date('2026-05-12'),
    author: 'FreshWorks Team',
    tag: 'Strategy',
    excerpt: 'Customers forgive a slow fix far more easily than a slow first reply.',
    body: 'Full article body goes here — replace with real content when publishing.'
  },
  {
    slug: 'ai-triage-explained',
    title: 'How AI ticket triage actually works (and where it fails)',
    date: new Date('2026-04-28'),
    author: 'FreshWorks Team',
    tag: 'Product',
    excerpt: 'A practical look at what AI can and cannot do in your support queue.',
    body: 'Full article body goes here — replace with real content when publishing.'
  },
  {
    slug: 'scaling-support-team',
    title: 'Scaling a support team from 2 to 20 without losing your voice',
    date: new Date('2026-04-09'),
    author: 'FreshWorks Team',
    tag: 'Growth',
    excerpt: 'Tone of voice degrades fast as teams grow — here is what kept ours consistent.',
    body: 'Full article body goes here — replace with real content when publishing.'
  }
];

const tickets = [
  { customer: 'Reema K.', subject: 'Refund on annual plan', status: 'Resolved', channel: 'email' },
  { customer: 'Vikram S.', subject: 'API rate limit increase', status: 'In progress', channel: 'chat' },
  { customer: 'Anita D.', subject: 'SSO login failing', status: 'Urgent', channel: 'email' },
  { customer: 'Tom Lee', subject: 'Billing address update', status: 'Resolved', channel: 'social' }
];

(async () => {
  await connectDB();
  console.log('🌱 Seeding database...');

  await pool.query('DELETE FROM tickets');
  await pool.query('DELETE FROM blog_posts');
  await pool.query('DELETE FROM users');

  for (const u of users) await User.create(u); // create() hashes the password

  for (const p of posts) await BlogPost.create(p);

  for (const t of tickets) await Ticket.create(t);

  console.log('✅ Seed complete:');
  console.log('   Admin login -> admin@freshworks-demo.com / Admin@123');
  console.log('   Agent login -> dev@freshworks-demo.com / Agent@123');

  await pool.end();
  process.exit(0);
})();
