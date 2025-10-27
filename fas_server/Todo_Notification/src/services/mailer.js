import nodemailer from "nodemailer";
import { buildWelcomeEmail } from "../utils/emailTemplates.js";

function getBool(val) {
  if (typeof val === "boolean") return val;
  if (typeof val === "string") return val === "true" || val === "1";
  return false;
}

export function createTransport() {
  const host = process.env.EMAIL_HOST;
  const port = parseInt(process.env.EMAIL_PORT || "587", 10);
  const user = process.env.EMAIL_USER || process.env.MAIL_USERNAME; // fallback for older key
  const pass = process.env.EMAIL_PASSWORD;

  if (!host || !port || !user || !pass) {
    throw new Error("Missing email SMTP configuration (EMAIL_HOST/EMAIL_PORT/EMAIL_USER/EMAIL_PASSWORD)");
  }

  const secure = port === 465 || getBool(process.env.EMAIL_SECURE);

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure, // true for 465, false for other ports like 587
    auth: { user, pass },
  });

  return transporter;
}

export async function sendWelcomeEmail({ to, username }) {
  const transporter = createTransport();
  const from = process.env.EMAIL_FROM || process.env.EMAIL_USER;

  const subject = "Chào mừng đến với ToDoList App";
  const html = buildWelcomeEmail(username);

  await transporter.sendMail({ from, to, subject, html });
  return { subject, html };
}
