"use server";

import { db } from "@/db";
import { leads } from "@/db/schema";
import { env } from "@/lib/env";
import { sendEmail } from "@/lib/email";
import { escapeHtml, escapeHtmlWithBreaks } from "@/lib/html";
import { assertRateLimit } from "@/lib/rate-limit";
import { leadSchema } from "@/lib/validation";

export type LeadState = {
  ok: boolean;
  message: string;
};

const subjectLabels: Record<string, string> = {
  lessons: "Piano Lessons",
  availability: "Availability",
  tuition: "Tuition",
  policies: "Studio policies",
  events: "Studio events",
  blog: "Medley Blog",
  other: "Other"
};

export async function submitLead(_: LeadState, formData: FormData): Promise<LeadState> {
  try {
    await assertRateLimit({ action: "lead-submit", limit: 4, windowMs: 1000 * 60 * 15 });
  } catch {
    return { ok: false, message: "Too many messages were sent from this connection. Please try again later." };
  }

  if (String(formData.get("website") ?? "")) {
    return { ok: true, message: "Thank you. Your inquiry has been sent, and Rene will follow up soon." };
  }

  const raw = Object.fromEntries(formData);
  const parsed = leadSchema.safeParse(raw);
  if (!parsed.success) {
    return { ok: false, message: parsed.error.issues[0]?.message ?? "Please check the form." };
  }

  const contact = parsed.data;
  const subject = contact.subject === "other" ? contact.otherSubject?.trim() || "Other" : subjectLabels[contact.subject];
  const fullName = `${contact.firstName} ${contact.lastName}`.trim();
  const schedulingNotes = [
    contact.referralSource ? `How they heard about Rene: ${contact.referralSource}` : "",
    contact.hasPiano ? `Piano/keyboard access: ${contact.hasPiano}` : "",
    contact.goals ? `Goals: ${contact.goals}` : ""
  ]
    .filter(Boolean)
    .join("\n\n");
  const lead = {
    studentName: fullName,
    parentName: contact.studentType ?? "",
    email: contact.email,
    phone: "",
    ageOrGrade: contact.childAge ?? "",
    lessonInterest: subject,
    experienceLevel: contact.experience || "Contact form",
    schedulingNotes,
    message: contact.message
  };

  if (db) {
    await db.insert(leads).values(lead);
  }

  await sendEmail({
    to: env.contactFormRecipients,
    subject: `New contact form message: ${subject}`,
    html: `
      <h1>New contact form message</h1>
      <p><strong>Name:</strong> ${escapeHtml(fullName)}</p>
      <p><strong>Email:</strong> ${escapeHtml(lead.email)}</p>
      <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
      <p><strong>Message:</strong><br>${escapeHtmlWithBreaks(lead.message)}</p>
    `
  });

  return {
    ok: true,
    message: "Thank you. Your inquiry has been sent, and Rene will follow up soon."
  };
}
