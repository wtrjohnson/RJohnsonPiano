import {
  boolean,
  integer,
  jsonb,
  numeric,
  pgEnum,
  pgTable,
  serial,
  text,
  timestamp,
  uniqueIndex,
  varchar
} from "drizzle-orm/pg-core";

export const leadStatusEnum = pgEnum("lead_status", ["new", "contacted", "waitlist", "enrolled", "archived"]);
export const postStatusEnum = pgEnum("post_status", ["draft", "published"]);
export const pageSectionTypeEnum = pgEnum("page_section_type", ["text", "imageText", "cta", "list"]);

export const blogPosts = pgTable("blog_posts", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 180 }).notNull(),
  slug: varchar("slug", { length: 220 }).notNull().unique(),
  excerpt: text("excerpt").notNull(),
  body: text("body").notNull(),
  tags: text("tags").notNull().default(""),
  imageUrl: text("image_url"),
  status: postStatusEnum("status").default("draft").notNull(),
  publishedAt: timestamp("published_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
});

// Undated information pinned to the top of a studio term (e.g. trio group assignments).
export const termNotes = pgTable("term_notes", {
  id: serial("id").primaryKey(),
  termName: varchar("term_name", { length: 20 }).notNull(),
  termYear: integer("term_year").notNull(),
  title: varchar("title", { length: 180 }).notNull(),
  body: text("body").notNull().default(""),
  sortOrder: integer("sort_order").notNull().default(0),
  isPublished: boolean("is_published").default(true).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
});

export const events = pgTable("events", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 180 }).notNull(),
  description: text("description").notNull().default(""),
  category: varchar("category", { length: 80 }).notNull().default("Studio"),
  location: text("location").notNull().default("Piano Studio of Rene Johnson"),
  startAt: timestamp("start_at", { withTimezone: true }).notNull(),
  endAt: timestamp("end_at", { withTimezone: true }),
  externalUrl: text("external_url"),
  isPublished: boolean("is_published").default(true).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
});

export const policySections = pgTable("policy_sections", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 140 }).notNull(),
  body: text("body").notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
});

export const pageContent = pgTable(
  "page_content",
  {
    id: serial("id").primaryKey(),
    pageKey: varchar("page_key", { length: 80 }).notNull(),
    fieldKey: varchar("field_key", { length: 120 }).notNull(),
    value: text("value").notNull().default(""),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
  },
  (table) => [uniqueIndex("page_content_page_field_idx").on(table.pageKey, table.fieldKey)]
);

export const pageSections = pgTable("page_sections", {
  id: serial("id").primaryKey(),
  pageKey: varchar("page_key", { length: 80 }).notNull(),
  sectionType: pageSectionTypeEnum("section_type").default("text").notNull(),
  eyebrow: varchar("eyebrow", { length: 120 }).notNull().default(""),
  title: varchar("title", { length: 180 }).notNull(),
  body: text("body").notNull().default(""),
  listItems: text("list_items").notNull().default(""),
  imageUrl: text("image_url").notNull().default(""),
  imageAlt: varchar("image_alt", { length: 180 }).notNull().default(""),
  ctaLabel: varchar("cta_label", { length: 80 }).notNull().default(""),
  ctaHref: text("cta_href").notNull().default(""),
  sortOrder: integer("sort_order").default(0).notNull(),
  isPublished: boolean("is_published").default(true).notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
});

export const resources = pgTable("resources", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 180 }).notNull(),
  description: text("description").notNull().default(""),
  url: text("url").notNull(),
  category: varchar("category", { length: 100 }).notNull().default("Theory"),
  sortOrder: integer("sort_order").default(0).notNull(),
  isPublished: boolean("is_published").default(true).notNull()
});

export const testimonials = pgTable("testimonials", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 120 }).notNull(),
  role: varchar("role", { length: 120 }).notNull(),
  quote: text("quote").notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
  isPublished: boolean("is_published").default(true).notNull()
});

export const tuitionSettings = pgTable("tuition_settings", {
  id: serial("id").primaryKey(),
  termName: varchar("term_name", { length: 100 }).notNull(),
  dueDateLabel: varchar("due_date_label", { length: 120 }).notNull(),
  lessonRates: jsonb("lesson_rates").$type<Record<string, number>>().notNull(),
  festivalFee: numeric("festival_fee", { precision: 10, scale: 2 }).default("0").notNull(),
  lateFee: numeric("late_fee", { precision: 10, scale: 2 }).default("20").notNull(),
  bookFeePreset: numeric("book_fee_preset", { precision: 10, scale: 2 }).default("0").notNull(),
  paymentInstructions: text("payment_instructions").notNull(),
  isActive: boolean("is_active").default(true).notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
});

export const leads = pgTable("leads", {
  id: serial("id").primaryKey(),
  studentName: varchar("student_name", { length: 140 }).notNull(),
  parentName: varchar("parent_name", { length: 140 }),
  email: varchar("email", { length: 180 }).notNull(),
  phone: varchar("phone", { length: 60 }),
  ageOrGrade: varchar("age_or_grade", { length: 80 }),
  lessonInterest: varchar("lesson_interest", { length: 80 }).notNull(),
  experienceLevel: varchar("experience_level", { length: 120 }).notNull(),
  schedulingNotes: text("scheduling_notes"),
  message: text("message").notNull(),
  status: leadStatusEnum("status").default("new").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
});

export const magicLinks = pgTable("magic_links", {
  id: serial("id").primaryKey(),
  email: varchar("email", { length: 180 }).notNull(),
  tokenHash: varchar("token_hash", { length: 128 }).notNull(),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  usedAt: timestamp("used_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull()
});

export const adminSessions = pgTable("admin_sessions", {
  id: serial("id").primaryKey(),
  email: varchar("email", { length: 180 }).notNull(),
  tokenHash: varchar("token_hash", { length: 128 }).notNull(),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull()
});
