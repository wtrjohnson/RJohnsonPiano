"use server";

import { db } from "@/db";
import { leads } from "@/db/schema";
import { env } from "@/lib/env";
import { sendEmail } from "@/lib/email";
import { escapeHtml, escapeHtmlWithBreaks } from "@/lib/html";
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
  const raw = Object.fromEntries(formData);
  const parsed = leadSchema.safeParse(raw);
  if (!parsed.success) {
    return { ok: false, message: parsed.error.issues[0]?.message ?? "Please check the form." };
  }

  const contact = parsed.data;
  const subject = contact.subject === "other" ? contact.otherSubject?.trim() || "Other" : subjectLabels[contact.subject];
  const fullName = `${contact.firstName} ${contact.lastName}`.trim();
  const enrichedMessage = [
    contact.studentType ? `Who lessons are for: ${contact.studentType}` : "",
    contact.childAge ? `Child age/adult note: ${contact.childAge}` : "",
    contact.referralSource ? `How they heard about Rene: ${contact.referralSource}` : "",
    contact.hasPiano ? `Piano/keyboard access: ${contact.hasPiano}` : "",
    contact.experience ? `Experience: ${contact.experience}` : "",
    contact.goals ? `Goals: ${contact.goals}` : "",
    contact.message ? `Message: ${contact.message}` : ""
  ]
    .filter(Boolean)
    .join("\n\n");
  const lead = {
    studentName: fullName,
    parentName: "",
    email: contact.email,
    phone: "",
    ageOrGrade: contact.childAge ?? "",
    lessonInterest: subject,
    experienceLevel: contact.experience || "Contact form",
    schedulingNotes: contact.goals ?? "",
    message: enrichedMessage
  };

  if (db) {
    await db.insert(leads).values(lead);
  }

  await sendEmail({
    to: env.notificationEmail,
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
