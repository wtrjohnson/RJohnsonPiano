import { and, asc, desc, eq, gte, lt } from "drizzle-orm";
import { db } from "@/db";
import {
  blogPosts,
  events,
  leads,
  pageContent,
  pageSections,
  policySections,
  resources,
  testimonials,
  termNotes,
  tuitionSettings
} from "@/db/schema";
import { getPageContentDefaults } from "@/lib/page-content";
import { defaultTuitionPricingConfig, parseTuitionPricingConfig } from "@/lib/tuition-pricing";
import {
  seedBlogPosts,
  seedEvents,
  seedPolicies,
  seedResources,
  seedTestimonials,
  seedTuitionSettings
} from "@/lib/seed-data";

export async function getPublishedPosts() {
  if (!db) return seedBlogPosts.filter((post) => post.status === "published");
  return db.select().from(blogPosts).where(eq(blogPosts.status, "published")).orderBy(desc(blogPosts.publishedAt));
}

export async function getAllPosts() {
  if (!db) return seedBlogPosts;
  return db.select().from(blogPosts).orderBy(desc(blogPosts.updatedAt));
}

export async function getPostBySlug(slug: string) {
  if (!db) return seedBlogPosts.find((post) => post.slug === slug && post.status === "published") ?? null;
  const [post] = await db
    .select()
    .from(blogPosts)
    .where(and(eq(blogPosts.slug, slug), eq(blogPosts.status, "published")))
    .limit(1);
  return post ?? null;
}

export async function getUpcomingEvents(limit?: number) {
  if (!db) return seedEvents.filter((event) => event.isPublished && event.startAt >= new Date()).slice(0, limit);
  const query = db
    .select()
    .from(events)
    .where(and(eq(events.isPublished, true), gte(events.startAt, new Date())))
    .orderBy(asc(events.startAt));
  const rows = await query;
  return limit ? rows.slice(0, limit) : rows;
}

export async function getPastEvents(limit = 12) {
  if (!db) return seedEvents.filter((event) => event.startAt < new Date()).slice(0, limit);
  const rows = await db.select().from(events).where(lt(events.startAt, new Date())).orderBy(desc(events.startAt));
  return rows.slice(0, limit);
}

export async function getAllEvents() {
  if (!db) return seedEvents;
  return db.select().from(events).orderBy(asc(events.startAt));
}

// Term notes fall back to none if the term_notes table is missing (migration 0004 not yet run),
// so the calendar keeps working.
export async function getAllTermNotes() {
  if (!db) return [];
  try {
    return await db.select().from(termNotes).orderBy(asc(termNotes.termYear), asc(termNotes.sortOrder), asc(termNotes.id));
  } catch (error) {
    console.error("Could not load term notes", error);
    return [];
  }
}

export async function getPublishedTermNotes() {
  if (!db) return [];
  try {
    return await db
      .select()
      .from(termNotes)
      .where(eq(termNotes.isPublished, true))
      .orderBy(asc(termNotes.termYear), asc(termNotes.sortOrder), asc(termNotes.id));
  } catch (error) {
    console.error("Could not load term notes", error);
    return [];
  }
}

export async function getPublishedEvents() {
  if (!db) return seedEvents.filter((event) => event.isPublished);
  return db.select().from(events).where(eq(events.isPublished, true)).orderBy(asc(events.startAt));
}

export async function getEventById(id: number) {
  if (!db) return seedEvents[id - 1] ?? null;
  const [event] = await db.select().from(events).where(eq(events.id, id)).limit(1);
  return event ?? null;
}

export async function getPublishedEventById(id: number) {
  if (!db) {
    const event = seedEvents[id - 1];
    return event?.isPublished ? event : null;
  }
  const [event] = await db
    .select()
    .from(events)
    .where(and(eq(events.id, id), eq(events.isPublished, true)))
    .limit(1);
  return event ?? null;
}

export async function getPolicies() {
  if (!db) return seedPolicies;
  return db.select().from(policySections).orderBy(asc(policySections.sortOrder));
}

export async function getPageContent(pageKey: string) {
  const defaults = getPageContentDefaults(pageKey);
  if (!db) return defaults;
  try {
    const rows = await db.select().from(pageContent).where(eq(pageContent.pageKey, pageKey));
    return rows.reduce(
      (content, row) => ({
        ...content,
        [row.fieldKey]: row.value || defaults[row.fieldKey] || ""
      }),
      defaults
    );
  } catch {
    return defaults;
  }
}

export async function getPublishedPageSections(pageKey: string) {
  if (!db) return [];
  try {
    return await db
      .select()
      .from(pageSections)
      .where(and(eq(pageSections.pageKey, pageKey), eq(pageSections.isPublished, true)))
      .orderBy(asc(pageSections.sortOrder), asc(pageSections.id));
  } catch {
    return [];
  }
}

export async function getAllPageSections(pageKey: string) {
  if (!db) return [];
  try {
    return await db.select().from(pageSections).where(eq(pageSections.pageKey, pageKey)).orderBy(asc(pageSections.sortOrder), asc(pageSections.id));
  } catch {
    return [];
  }
}

export async function getResources() {
  if (!db) return seedResources;
  return db.select().from(resources).where(eq(resources.isPublished, true)).orderBy(asc(resources.sortOrder));
}

export async function getAllResources() {
  if (!db) return seedResources;
  return db.select().from(resources).orderBy(asc(resources.sortOrder));
}

export async function getTestimonials() {
  if (!db) return seedTestimonials;
  return db.select().from(testimonials).where(eq(testimonials.isPublished, true)).orderBy(asc(testimonials.sortOrder));
}

export async function getAllTestimonials() {
  if (!db) return seedTestimonials;
  return db.select().from(testimonials).orderBy(asc(testimonials.sortOrder));
}

export async function getTuitionSettings() {
  if (!db) return seedTuitionSettings;
  return db.select().from(tuitionSettings).where(eq(tuitionSettings.isActive, true)).orderBy(asc(tuitionSettings.id));
}

export async function getTuitionPricingConfig() {
  if (!db) return defaultTuitionPricingConfig;
  const [row] = await db
    .select()
    .from(pageContent)
    .where(and(eq(pageContent.pageKey, "tuitionPricing"), eq(pageContent.fieldKey, "config")))
    .limit(1);
  return parseTuitionPricingConfig(row?.value);
}

export async function getAllTuitionSettings() {
  if (!db) return seedTuitionSettings;
  return db.select().from(tuitionSettings).orderBy(asc(tuitionSettings.id));
}

export async function getLeads() {
  if (!db) return [];
  return db.select().from(leads).orderBy(desc(leads.createdAt));
}
