import nodemailer from "nodemailer";
import { APP_NAME, APP_URL } from "@/lib/constants";

function getTransporter() {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT ?? 587);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !user || !pass) {
    return null;
  }

  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: {
      user,
      pass
    }
  });
}

export async function sendSubmissionConfirmationEmail(input: {
  fullName: string;
  email: string;
  scriptTitle: string;
  directorName: string;
}) {
  const transporter = getTransporter();
  const from = process.env.MAIL_FROM ?? `${APP_NAME} <noreply@dreammedia.studio>`;

  const html = `
    <div style="font-family: Inter, Arial, sans-serif; background:#0B0B0B; color:#FFFFFF; padding:40px;">
      <div style="max-width:620px; margin:0 auto; background:#141414; border:1px solid rgba(212,175,55,0.3); border-radius:24px; padding:32px;">
        <p style="letter-spacing:0.32em; text-transform:uppercase; color:#D4AF37; font-size:12px; margin-bottom:12px;">DreamMedia</p>
        <h1 style="font-family: 'Playfair Display', Georgia, serif; font-size:36px; margin:0 0 16px;">Script Submission Received</h1>
        <p style="line-height:1.8; color:#D8D8D8;">Hello ${input.fullName},</p>
        <p style="line-height:1.8; color:#D8D8D8;">
          Thank you for submitting <strong>${input.scriptTitle}</strong> with ${APP_NAME}. Our story development team has received your materials and will review the project for creative and production potential.
        </p>
        <p style="line-height:1.8; color:#D8D8D8;">
          If your short film aligns with our slate, we will contact director <strong>${input.directorName}</strong> to begin discussion on next steps, production feasibility, and collaboration.
        </p>
        <div style="margin:28px 0; padding:20px; border-radius:18px; background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.08);">
          <p style="margin:0 0 8px; color:#FFFFFF;">What happens next</p>
          <p style="margin:0; line-height:1.8; color:#BDBDBD;">
            1. Internal creative review<br />
            2. Story and production assessment<br />
            3. Outreach if selected for development
          </p>
        </div>
        <a href="${APP_URL}/productions" style="display:inline-block; padding:14px 22px; background:#D4AF37; color:#0B0B0B; border-radius:999px; text-decoration:none; font-weight:600;">
          Explore DreamMedia Productions
        </a>
      </div>
    </div>
  `;

  if (!transporter) {
    console.info("SMTP not configured. Confirmation email skipped for", input.email);
    return;
  }

  await transporter.sendMail({
    from,
    to: input.email,
    subject: "DreamMedia Script Submission Received",
    html
  });
}
