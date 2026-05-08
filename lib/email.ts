import nodemailer from "nodemailer";

const smtpHost = process.env.SMTP_HOST;
const smtpPort = Number(process.env.SMTP_PORT || "587");
const smtpUser = process.env.SMTP_USER;
const smtpPass = process.env.SMTP_PASSWORD;
const fromAddress = process.env.EMAIL_FROM || "FinNova AI <no-reply@finnova.ai>";

const transporter = nodemailer.createTransport({
  host: smtpHost || "smtp.example.com",
  port: smtpPort,
  secure: smtpPort === 465,
  auth: smtpUser && smtpPass ? { user: smtpUser, pass: smtpPass } : undefined,
});

export async function sendEmail({
  to,
  subject,
  html,
  text,
}: {
  to: string;
  subject: string;
  html: string;
  text?: string;
}) {
  if (!smtpHost || !smtpUser || !smtpPass) {
    console.warn("SMTP credentials are not configured, skipping email delivery.");
    console.info(`Email preview: to=${to}, subject=${subject}`);
    return;
  }

  await transporter.sendMail({
    from: fromAddress,
    to,
    subject,
    html,
    text,
  });
}
