const nodemailer = require("nodemailer");

const createTransporter = () => {
  const host = process.env.EMAIL_HOST || "smtp.mailtrap.io";
  const port = parseInt(process.env.EMAIL_PORT || "587", 10);
  const user = process.env.EMAIL_USER;
  const pass = process.env.EMAIL_PASSWORD;

  if (!user || !pass) {
    return null;
  }

  return nodemailer.createTransport({
    host,
    port,
    secure: process.env.EMAIL_SECURE === "true",
    auth: { user, pass }
  });
};

const sendEmail = async ({ to, subject, html, text }) => {
  const transporter = createTransporter();
  const fromName = process.env.EMAIL_FROM_NAME || "Mushraf Portfolio";
  const fromAddress = process.env.EMAIL_FROM_ADDRESS || process.env.EMAIL_USER || "contact@portfolio.dev";

  if (!transporter) {
    console.log(`[EMAIL SIMULATED - NO SMTP CONFIG] To: ${to} | Subject: ${subject}`);
    return { success: true, simulated: true };
  }

  try {
    const info = await transporter.sendMail({
      from: `"${fromName}" <${fromAddress}>`,
      to,
      subject,
      text: text || html.replace(/<[^>]*>?/gm, ""),
      html
    });
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error("Email delivery failed:", error.message);
    return { success: false, error: error.message };
  }
};

module.exports = {
  sendEmail
};
