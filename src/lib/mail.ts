import nodemailer from "nodemailer";

const transporter = process.env.SMTP_HOST
  ? nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT ?? 587),
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    })
  : null;

export async function sendOtpMail(to: string, otp: string) {
  if (!transporter) return console.log(`[DEV] OTP for ${to}: ${otp}`);
  await transporter.sendMail({
    from: process.env.MAIL_FROM ?? process.env.SMTP_USER,
    to,
    subject: "MyDiaries App login code",
    text: `Your login code is ${otp}. It expires in 5 minutes. Don't share it.`,
  });
}