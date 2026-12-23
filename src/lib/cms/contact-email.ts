import "server-only";
import { ApiError } from "./http";
import type { ContactInput } from "./types";

const CONTACT_RECIPIENT = "info@aviralaw.com";

export async function sendContactNotification(enquiryId: string, data: ContactInput) {
  const apiKey = process.env.BREVO_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !from) {
    throw new ApiError(
      503,
      "The enquiry email service is not configured yet. Please email info@aviralaw.com directly.",
    );
  }

  const response = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: {
      "api-key": apiKey,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      sender: { email: from, name: "Avira Law" },
      to: [{ email: CONTACT_RECIPIENT }],
      replyTo: { email: data.email, name: data.name },
      subject: `New website enquiry from ${data.name}`,
      text: [
        "A new enquiry was submitted through aviralaw.com.",
        "",
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        `Organisation: ${data.organisation || "Not provided"}`,
        `Contact number: ${data.phone || "Not provided"}`,
        "",
        "Message:",
        data.message,
      ].join("\n"),
      tags: ["website-enquiry", enquiryId],
    }),
  });

  if (!response.ok) {
    console.error(`[Avira CMS] Enquiry email delivery failed (HTTP ${response.status}).`);
    throw new ApiError(
      502,
      "Your enquiry was saved, but we couldn't email it. Please email info@aviralaw.com directly.",
    );
  }
}
