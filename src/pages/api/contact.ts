import type { NextApiRequest, NextApiResponse } from "next";
import nodemailer from "nodemailer";

// ⭐ SIMPLE RATE LIMIT STORE
const rateLimit = new Map<string, number>();
const LIMIT_TIME = 20 * 1000; // 20 seconds

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ success: false, message: "Method not allowed" });
  }

  const ip = (req.headers["x-forwarded-for"] as string) || req.socket.remoteAddress || "unknown";

  // ⭐ Rate limit check
  const lastRequest = rateLimit.get(ip);
  if (lastRequest && Date.now() - lastRequest < LIMIT_TIME) {
    return res.status(429).json({ success: false, message: "Too many requests. Please wait." });
  }

  rateLimit.set(ip, Date.now());

  const { name, email, message, honeytrap } = req.body;

  // ⭐ Honeypot spam protection
  if (honeytrap && honeytrap.trim() !== "") {
    return res.status(400).json({ success: false, message: "Bot detected" });
  }

  if (!name || !email || !message) {
    return res.status(422).json({ success: false, message: "Invalid form data" });
  }

  // ⭐ SEND EMAIL
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      }
    });

    const mailOptions = {
      from: `"SV Creative Media" <${process.env.SMTP_USER}>`,
      to: process.env.CONTACT_RECEIVER,
      replyTo: email, // makes replying easy
      subject: "New Contact Form Message",
      html: `
        <h2>New Inquiry</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `
    };


    await transporter.sendMail(mailOptions);

    return res.status(200).json({ success: true, message: "Message sent successfully" });

  } catch (error) {
    console.error("Mail error:", error);
    return res.status(500).json({ success: false, message: "Email error" });
  }
}
