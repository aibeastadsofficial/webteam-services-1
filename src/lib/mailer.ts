import nodemailer from "nodemailer";
import type { EnquiryItem } from "@/types/agency";

export async function sendEnquiryNotification(
  enquiry: EnquiryItem,
  notifyEmail: string
): Promise<{ sent: boolean; mode: "smtp" | "logged" }> {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !user || !pass) {
    console.info(
      `[Enquiry Notification Logged] New enquiry from ${enquiry.fullName} (${enquiry.email}) for ${enquiry.service} — Budget: ${enquiry.budget}`
    );
    return { sent: false, mode: "logged" };
  }

  try {
    const transporter = nodemailer.createTransport({
      host,
      port: Number(process.env.SMTP_PORT || 587),
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: { user, pass },
    });

    await transporter.sendMail({
      from: process.env.SMTP_FROM || `"WEBTEAM SERVICES" <${user}>`,
      to: process.env.ENQUIRY_NOTIFY_EMAIL || notifyEmail,
      replyTo: enquiry.email,
      subject: `[New Project Enquiry] ${enquiry.fullName} — ${enquiry.service} (${enquiry.budget})`,
      html: `
        <div style="font-family: Inter, Arial, sans-serif; max-width: 640px; margin: 0 auto; padding: 32px; background: #111111; color: #ffffff;">
          <div style="border-bottom: 3px solid #FF5C00; padding-bottom: 16px; margin-bottom: 24px;">
            <span style="color: #FF5C00; font-weight: 800; letter-spacing: 0.12em; text-transform: uppercase; font-size: 12px;">New Agency Enquiry</span>
            <h1 style="margin: 8px 0 0; font-size: 28px; color: #ffffff;">${enquiry.fullName}</h1>
          </div>
          <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
            <tr><td style="padding: 8px 0; color: #AAAAAA;">Email</td><td style="padding: 8px 0;">${enquiry.email}</td></tr>
            <tr><td style="padding: 8px 0; color: #AAAAAA;">Phone</td><td style="padding: 8px 0;">${enquiry.phone}</td></tr>
            <tr><td style="padding: 8px 0; color: #AAAAAA;">Company</td><td style="padding: 8px 0;">${enquiry.company || "—"}</td></tr>
            <tr><td style="padding: 8px 0; color: #AAAAAA;">Required Service</td><td style="padding: 8px 0; color: #FF5C00; font-weight: 700;">${enquiry.service}</td></tr>
            <tr><td style="padding: 8px 0; color: #AAAAAA;">Budget Range</td><td style="padding: 8px 0;">${enquiry.budget}</td></tr>
          </table>
          <div style="margin-top: 24px; padding: 16px; background: #191919; border-left: 3px solid #FF5C00;">
            <div style="color: #AAAAAA; font-size: 12px; text-transform: uppercase; margin-bottom: 8px;">Project Brief</div>
            <div style="line-height: 1.6; white-space: pre-wrap;">${enquiry.description}</div>
          </div>
        </div>
      `,
    });

    return { sent: true, mode: "smtp" };
  } catch (err) {
    console.error("[Enquiry SMTP Error]", err);
    return { sent: false, mode: "logged" };
  }
}
