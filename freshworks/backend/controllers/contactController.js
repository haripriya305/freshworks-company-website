const ContactMessage = require('../models/ContactMessage');
const { sendEmail, templates } = require('../utils/email');

exports.submitContact = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;
    if (!name || !email || !subject || !message) {
      return res.status(400).json({ message: 'All fields are required' });
    }
    const doc = await ContactMessage.create({ name, email, subject, message });

    sendEmail({ to: email, subject: 'We received your message — FreshWorks', html: templates.contactReceived(name) });
    sendEmail({
      to: process.env.ADMIN_EMAIL || 'admin@freshworks-demo.com',
      subject: `New contact form: ${subject}`,
      html: templates.contactAdminAlert({ name, email, subject, message })
    });

    res.status(201).json({ message: 'Message received', id: doc.id });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
