CREATE TYPE "public"."page_section_type" AS ENUM('text', 'imageText', 'cta', 'list');--> statement-breakpoint
CREATE TABLE "page_sections" (
	"id" serial PRIMARY KEY NOT NULL,
	"page_key" varchar(80) NOT NULL,
	"section_type" "page_section_type" DEFAULT 'text' NOT NULL,
	"eyebrow" varchar(120) DEFAULT '' NOT NULL,
	"title" varchar(180) NOT NULL,
	"body" text DEFAULT '' NOT NULL,
	"list_items" text DEFAULT '' NOT NULL,
	"image_url" text DEFAULT '' NOT NULL,
	"image_alt" varchar(180) DEFAULT '' NOT NULL,
	"cta_label" varchar(80) DEFAULT '' NOT NULL,
	"cta_href" text DEFAULT '' NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"is_published" boolean DEFAULT true NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
