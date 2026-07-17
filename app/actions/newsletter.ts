"use server";

import { env } from "@/lib/env";
import { sendEmail } from "@/lib/email";
import { escapeHtml } from "@/lib/html";
import { z } from "zod";

const newsletterSchema = z.object({
  email: z.string().email("Please enter a valid email address."),
  name: z.string().optional()
});

export type NewsletterState = {
  ok: boolean;
  message: string;
};

export async function submitNewsletterSignup(_: NewsletterState, formData: FormData): Promise<NewsletterState> {
  const parsed = newsletterSchema.safeParse(Object.fromEntries(formData));

  if (!parsed.success) {
    return { ok: false, message: parsed.error.issues[0]?.message ?? "Please check the form." };
  }

  const { email, name } = parsed.data;

  await sendEmail({
    to: env.notificationEmail,
    subject: "New Medley Blog signup",
    html: `
      <h1>New Medley Blog signup</h1>
      <p><strong>Name:</strong> ${escapeHtml(name || "N/A")}</p>
      <p><strong>Email:</strong> ${escapeHtml(email)}</p>
    `
  });

  return { ok: true, message: "Thank you. Rene will add you to Medley Blog updates." };
}
