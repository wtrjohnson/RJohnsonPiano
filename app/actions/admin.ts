"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { blogPosts, events, leads, pageContent, pageSections, policySections, resources, termNotes, testimonials, tuitionSettings } from "@/db/schema";
import { requireAdmin } from "@/lib/auth";
import { getPageContentDefinition } from "@/lib/page-content";
import { safeHref, safeImageSrc } from "@/lib/safe-url";
import { sanitizeHtml } from "@/lib/sanitize-html";
import { parseStudioDateTime } from "@/lib/studio-time";
import { normalizeTuitionPricingConfig } from "@/lib/tuition-pricing";
import {
  blogPostSchema,
  eventSchema,
  termNoteSchema,
  policySchema,
  pageSectionSchema,
  resourceSchema,
  testimonialSchema,
  tuitionSchema
} from "@/lib/validation";

function needDb() {
  if (!db) throw new Error("DATABASE_URL is required for admin mutations.");
  return db;
}

function formObject(formData: FormData) {
  return Object.fromEntries(formData.entries()) as Record<string, unknown>;
}

function maybeId(formData: FormData) {
  const id = Number(formData.get("id"));
  return Number.isFinite(id) && id > 0 ? id : null;
}

export async function saveBlogPost(formData: FormData) {
  await requireAdmin();
  const parsed = blogPostSchema.parse(formObject(formData));
  const values = {
    ...parsed,
    imageUrl: safeImageSrc(parsed.imageUrl) || null,
    excerpt: sanitizeHtml(parsed.excerpt),
    body: sanitizeHtml(parsed.body),
    tags: normalizeTags(parsed.tags),
    publishedAt: parsed.publishedAt ? new Date(parsed.publishedAt) : null,
    updatedAt: new Date()
  };
  const id = maybeId(formData);
  const database = needDb();
  if (id) await database.update(blogPosts).set(values).where(eq(blogPosts.id, id));
  else await database.insert(blogPosts).values(values);
  revalidatePath("/blog");
  revalidatePath("/admin/blog");
  redirect("/admin/blog");
}

function normalizeTags(value?: string | null) {
  return Array.from(
    new Set(
      (value ?? "")
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean)
    )
  ).join(", ");
}

export async function deleteBlogPost(formData: FormData) {
  await requireAdmin();
  const id = maybeId(formData);
  if (id) await needDb().delete(blogPosts).where(eq(blogPosts.id, id));
  revalidatePath("/blog");
  redirect("/admin/blog");
}

export async function saveEvent(formData: FormData) {
  await requireAdmin();
  const raw = formObject(formData);
  raw.isPublished = formData.get("isPublished") === "true";
  const parsed = eventSchema.parse(raw);
  const values = {
    ...parsed,
    description: sanitizeHtml(parsed.description ?? ""),
    location: parsed.location ?? "",
    externalUrl: safeHref(parsed.externalUrl) || null,
    // The form's datetime-local values have no zone: they are studio (Eastern) wall-clock times.
    startAt: parseStudioDateTime(parsed.startAt),
    endAt: parsed.endAt ? parseStudioDateTime(parsed.endAt) : null,
    updatedAt: new Date()
  };
  const id = maybeId(formData);
  const database = needDb();
  if (id) await database.update(events).set(values).where(eq(events.id, id));
  else await database.insert(events).values(values);
  revalidatePath("/events");
  redirect(adminEventsHref(formData));
}

export async function deleteEvent(formData: FormData) {
  await requireAdmin();
  const id = maybeId(formData);
  if (id) await needDb().delete(events).where(eq(events.id, id));
  revalidatePath("/events");
  redirect(adminEventsHref(formData));
}

export async function saveTermNote(formData: FormData) {
  await requireAdmin();
  const raw = formObject(formData);
  raw.isPublished = formData.get("isPublished") === "true";
  const parsed = termNoteSchema.parse(raw);
  const values = { ...parsed, body: sanitizeHtml(parsed.body ?? ""), updatedAt: new Date() };
  const id = maybeId(formData);
  const database = needDb();
  if (id) await database.update(termNotes).set(values).where(eq(termNotes.id, id));
  else await database.insert(termNotes).values(values);
  revalidatePath("/events");
  redirect(adminEventsHref(formData));
}

export async function deleteTermNote(formData: FormData) {
  await requireAdmin();
  const id = maybeId(formData);
  if (id) await needDb().delete(termNotes).where(eq(termNotes.id, id));
  revalidatePath("/events");
  redirect(adminEventsHref(formData));
}

function adminEventsHref(formData: FormData) {
  return formData.get("returnTab") === "past" ? "/admin/events?tab=past" : "/admin/events";
}

export async function savePolicy(formData: FormData) {
  await requireAdmin();
  const parsed = policySchema.parse(formObject(formData));
  const values = { ...parsed, updatedAt: new Date() };
  values.body = sanitizeHtml(values.body);
  const id = maybeId(formData);
  const database = needDb();
  if (id) await database.update(policySections).set(values).where(eq(policySections.id, id));
  else await database.insert(policySections).values(values);
  revalidatePath("/policies");
  redirect("/admin/policies");
}

export async function deletePolicy(formData: FormData) {
  await requireAdmin();
  const id = maybeId(formData);
  if (id) await needDb().delete(policySections).where(eq(policySections.id, id));
  revalidatePath("/policies");
  redirect("/admin/policies");
}

export async function savePageContent(formData: FormData) {
  await requireAdmin();
  const pageKey = String(formData.get("pageKey") ?? "");
  const definition = getPageContentDefinition(pageKey);
  if (!definition) throw new Error("Unknown editable page.");

  const database = needDb();
  for (const field of definition.fields) {
    const submittedValue = String(formData.get(field.key) ?? "").trim();
    const rawValue = field.type === "textarea" ? sanitizeHtml(submittedValue) : submittedValue;
    const value = rawValue || field.defaultValue;
    if (value.length > field.maxLength) {
      throw new Error(`${field.label} must be ${field.maxLength} characters or fewer.`);
    }

    await database
      .insert(pageContent)
      .values({
        pageKey,
        fieldKey: field.key,
        value,
        updatedAt: new Date()
      })
      .onConflictDoUpdate({
        target: [pageContent.pageKey, pageContent.fieldKey],
        set: {
          value,
          updatedAt: new Date()
        }
      });
  }

  revalidatePath(definition.path);
  revalidatePath("/admin/pages");
  redirect(`/admin/pages?page=${pageKey}`);
}

export async function resetPageContent(formData: FormData) {
  await requireAdmin();
  const pageKey = String(formData.get("pageKey") ?? "");
  const definition = getPageContentDefinition(pageKey);
  if (!definition) throw new Error("Unknown editable page.");

  await needDb().delete(pageContent).where(eq(pageContent.pageKey, pageKey));
  revalidatePath(definition.path);
  revalidatePath("/admin/pages");
  redirect(`/admin/pages?page=${pageKey}`);
}

export async function savePageSection(formData: FormData) {
  await requireAdmin();
  const raw = formObject(formData);
  raw.isPublished = formData.get("isPublished") === "true";
  const parsed = pageSectionSchema.parse(raw);
  const definition = getPageContentDefinition(parsed.pageKey);
  if (!definition) throw new Error("Unknown editable page.");

  const values = {
    pageKey: parsed.pageKey,
    sectionType: parsed.sectionType,
    eyebrow: parsed.eyebrow?.trim() ?? "",
    title: parsed.title.trim(),
    body: sanitizeHtml(parsed.body?.trim() ?? ""),
    listItems: parsed.listItems?.trim() ?? "",
    imageUrl: safeImageSrc(parsed.imageUrl),
    imageAlt: parsed.imageAlt?.trim() ?? "",
    ctaLabel: parsed.ctaLabel?.trim() ?? "",
    ctaHref: safeHref(parsed.ctaHref),
    sortOrder: parsed.sortOrder,
    isPublished: parsed.isPublished,
    updatedAt: new Date()
  };

  const id = maybeId(formData);
  const database = needDb();
  if (id) await database.update(pageSections).set(values).where(eq(pageSections.id, id));
  else await database.insert(pageSections).values(values);

  revalidatePath(definition.path);
  revalidatePath("/admin/pages");
  redirect(`/admin/pages?page=${parsed.pageKey}`);
}

export async function deletePageSection(formData: FormData) {
  await requireAdmin();
  const pageKey = String(formData.get("pageKey") ?? "");
  const definition = getPageContentDefinition(pageKey);
  if (!definition) throw new Error("Unknown editable page.");
  const id = maybeId(formData);
  if (id) await needDb().delete(pageSections).where(eq(pageSections.id, id));
  revalidatePath(definition.path);
  revalidatePath("/admin/pages");
  redirect(`/admin/pages?page=${pageKey}`);
}

export async function saveResource(formData: FormData) {
  await requireAdmin();
  const raw = formObject(formData);
  raw.isPublished = formData.get("isPublished") === "true";
  const parsed = resourceSchema.parse(raw);
  parsed.description = sanitizeHtml(parsed.description ?? "");
  parsed.url = safeHref(parsed.url);
  const id = maybeId(formData);
  const database = needDb();
  if (id) await database.update(resources).set(parsed).where(eq(resources.id, id));
  else await database.insert(resources).values(parsed);
  revalidatePath("/resources");
  redirect("/admin/resources");
}

export async function deleteResource(formData: FormData) {
  await requireAdmin();
  const id = maybeId(formData);
  if (id) await needDb().delete(resources).where(eq(resources.id, id));
  revalidatePath("/resources");
  redirect("/admin/resources");
}

export async function saveTestimonial(formData: FormData) {
  await requireAdmin();
  const raw = formObject(formData);
  raw.isPublished = formData.get("isPublished") === "true";
  const parsed = testimonialSchema.parse(raw);
  parsed.quote = sanitizeHtml(parsed.quote);
  const id = maybeId(formData);
  const database = needDb();
  if (id) await database.update(testimonials).set(parsed).where(eq(testimonials.id, id));
  else await database.insert(testimonials).values(parsed);
  revalidatePath("/about");
  redirect("/admin/testimonials");
}

export async function deleteTestimonial(formData: FormData) {
  await requireAdmin();
  const id = maybeId(formData);
  if (id) await needDb().delete(testimonials).where(eq(testimonials.id, id));
  revalidatePath("/about");
  redirect("/admin/testimonials");
}

export async function saveTuition(formData: FormData) {
  await requireAdmin();
  const raw = formObject(formData);
  raw.isActive = formData.get("isActive") === "true";
  const parsed = tuitionSchema.parse(raw);
  const values = {
    termName: parsed.termName,
    dueDateLabel: parsed.dueDateLabel,
    lessonRates: {
      "30": parsed.rate30,
      "45": parsed.rate45,
      "60": parsed.rate60
    },
    festivalFee: String(parsed.festivalFee),
    lateFee: String(parsed.lateFee),
    bookFeePreset: String(parsed.bookFeePreset),
    paymentInstructions: sanitizeHtml(parsed.paymentInstructions),
    isActive: parsed.isActive,
    updatedAt: new Date()
  };
  const id = maybeId(formData);
  const database = needDb();
  if (id) await database.update(tuitionSettings).set(values).where(eq(tuitionSettings.id, id));
  else await database.insert(tuitionSettings).values(values);
  revalidatePath("/tuition");
  redirect("/admin/tuition");
}

export async function deleteTuition(formData: FormData) {
  await requireAdmin();
  const id = maybeId(formData);
  if (id) await needDb().delete(tuitionSettings).where(eq(tuitionSettings.id, id));
  revalidatePath("/tuition");
  redirect("/admin/tuition");
}

export async function saveTuitionPricing(formData: FormData) {
  await requireAdmin();
  const config = normalizeTuitionPricingConfig(JSON.parse(String(formData.get("config") ?? "{}")));
  const database = needDb();
  await database
    .insert(pageContent)
    .values({
      pageKey: "tuitionPricing",
      fieldKey: "config",
      value: JSON.stringify(config),
      updatedAt: new Date()
    })
    .onConflictDoUpdate({
      target: [pageContent.pageKey, pageContent.fieldKey],
      set: {
        value: JSON.stringify(config),
        updatedAt: new Date()
      }
    });
  revalidatePath("/tuition");
  revalidatePath("/admin/tuition");
  redirect("/admin/tuition");
}

export async function updateLeadStatus(formData: FormData) {
  await requireAdmin();
  const id = maybeId(formData);
  const status = String(formData.get("status") ?? "new") as "new" | "contacted" | "waitlist" | "enrolled" | "archived";
  if (id) await needDb().update(leads).set({ status, updatedAt: new Date() }).where(eq(leads.id, id));
  revalidatePath("/admin/leads");
  redirect("/admin/leads");
}

export async function deleteLead(formData: FormData) {
  await requireAdmin();
  const id = maybeId(formData);
  if (id) await needDb().delete(leads).where(eq(leads.id, id));
  revalidatePath("/admin/leads");
  redirect("/admin/leads");
}
