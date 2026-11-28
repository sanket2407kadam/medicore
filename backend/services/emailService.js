const nodemailer = require('nodemailer');

async function sendEmail({ to, subject, text, html }) {
  if (!process.env.SMTP_HOST) return null;
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === 'true',
    auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined
  });
  return transporter.sendMail({ from: process.env.SMTP_FROM || 'MediCore <no-reply@medicore.local>', to, subject, text, html });
}

module.exports = { sendEmail };