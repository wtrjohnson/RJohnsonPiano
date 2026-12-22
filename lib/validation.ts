import { z } from "zod";
import { isSafeHref, isSafeImageSrc } from "@/lib/safe-url";
import { studioTermNames } from "@/lib/studio-terms";

export const leadSchema = z.object({
  firstName: z.string().trim().min(1, "Please enter your first name.").max(80),
  lastName: z.string().trim().min(1, "Please enter your last name.").max(80),
  email: z.string().trim().email("Please enter a valid email address.").max(180),
  subject: z.enum(["lessons", "availability", "tuition", "policies", "events", "blog", "other"]),
  otherSubject: z.string().trim().max(120).optional(),
  studentType: z.string().trim().max(40).optional(),
  childAge: z.string().trim().max(120).optional(),
  referralSource: z.string().trim().max(240).optional(),
  hasPiano: z.string().trim().max(80).optional(),
  experience: z.string().trim().max(1200).optional(),
  goals: z.string().trim().max(1200).optional(),
  message: z.string().trim().min(10, "Please share a little more about what you are looking for.").max(2000)
}).superRefine((value, context) => {
  if (value.subject === "other" && !value.otherSubject?.trim()) {
    context.addIssue({
      code: z.ZodIssueCode.custom,
      message: "Please enter a subject.",
      path: ["otherSubject"]
    });
  }
});

export const blogPostSchema = z.object({
  title: z.string().min(3),
  slug: z.string().min(3).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  excerpt: z.string().min(10, "Excerpt must be at least 10 characters."),
  body: z.string().min(20),
  tags: z.string().max(500).optional(),
  imageUrl: z.string().optional().refine(isSafeImageSrc, "Use a valid http(s) or site image URL."),
  status: z.enum(["draft", "published"]),
  publishedAt: z.string().optional()
});

export const eventSchema = z.object({
  title: z.string().min(3),
  description: z.string().optional(),
  category: z.string().min(2),
  location: z.string().optional(),
  startAt: z.string().min(1),
  endAt: z.string().optional(),
  externalUrl: z.string().optional().refine(isSafeHref, "Use a valid http(s), mail, phone, or site URL."),
  isPublished: z.coerce.boolean().default(true)
});

export const termNoteSchema = z.object({
  termName: z.enum(studioTermNames),
  termYear: z.coerce.number().int().min(2000).max(2100),
  title: z.string().min(3).max(180),
  body: z.string().optional(),
  sortOrder: z.coerce.number().int().default(0),
  isPublished: z.coerce.boolean().default(true)
});

export const policySchema = z.object({
  title: z.string().min(3),
  body: z.string().min(20),
  sortOrder: z.coerce.number().int().default(0)
});

export const resourceSchema = z.object({
  title: z.string().min(3),
  description: z.string().optional(),
  url: z
    .string()
    .trim()
    .refine((value) => !value || (z.string().url().safeParse(value).success && /^https?:\/\//i.test(value)), "Use an http(s) URL."),
  category: z.string().min(2),
  sortOrder: z.coerce.number().int().default(0),
  isPublished: z.coerce.boolean().default(true)
});

export const testimonialSchema = z.object({
  name: z.string().min(2),
  role: z.string().min(2),
  quote: z.string().min(20),
  sortOrder: z.coerce.number().int().default(0),
  isPublished: z.coerce.boolean().default(true)
});

export const pageSectionSchema = z.object({
  pageKey: z.string().min(1),
  sectionType: z.enum(["text", "imageText", "cta", "list"]).default("text"),
  eyebrow: z.string().max(120).optional(),
  title: z.string().min(2).max(180),
  body: z.string().optional(),
  listItems: z.string().optional(),
  imageUrl: z.string().optional().refine(isSafeImageSrc, "Use a valid http(s) or site image URL."),
  imageAlt: z.string().max(180).optional(),
  ctaLabel: z.string().max(80).optional(),
  ctaHref: z.string().optional().refine(isSafeHref, "Use a valid http(s), mail, phone, or site URL."),
  sortOrder: z.coerce.number().int().default(0),
  isPublished: z.coerce.boolean().default(true)
});

export const tuitionSchema = z.object({
  termName: z.string().min(2),
  dueDateLabel: z.string().min(2),
  rate30: z.coerce.number().min(0),
  rate45: z.coerce.number().min(0),
  rate60: z.coerce.number().min(0),
  festivalFee: z.coerce.number().min(0),
  lateFee: z.coerce.number().min(0),
  bookFeePreset: z.coerce.number().min(0),
  paymentInstructions: z.string().min(10),
  isActive: z.coerce.boolean().default(true)
});
