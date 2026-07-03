const nodemailer = require('nodemailer');

function buildTransport() {
  if (!process.env.SMTP_USER) return null; // Email is optional in dev
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: false,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
  });
}

const transporter = buildTransport();

async function sendEmail({ to, subject, html }) {
  if (!transporter) {
    console.log(`✉️  [email skipped — SMTP not configured] To: ${to} | Subject: ${subject}`);
    return;
  }
  try {
    await transporter.sendMail({ from: process.env.EMAIL_FROM, to, subject, html });
  } catch (err) {
    console.error('Email send failed:', err.message);
  }
}

const templates = {
  welcome: (name) => `<h2>Welcome to FreshWorks, ${name}!</h2><p>Your 14-day free trial has started. Log in to your dashboard to get going.</p>`,
  contactReceived: (name) => `<p>Hi ${name},</p><p>Thanks for reaching out — we've received your message and will reply within one business day.</p>`,
  contactAdminAlert: (data) => `<h3>New contact form submission</h3><p><b>From:</b> ${data.name} (${data.email})</p><p><b>Subject:</b> ${data.subject}</p><p>${data.message}</p>`,
  slaWarning: (ticketId) => `<p>⚠️ Ticket #${ticketId} is approaching its SLA deadline.</p>`
};

module.exports = { sendEmail, templates };
