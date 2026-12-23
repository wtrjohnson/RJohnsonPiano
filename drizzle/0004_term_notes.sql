CREATE TABLE IF NOT EXISTS "term_notes" (
	"id" serial PRIMARY KEY NOT NULL,
	"term_name" varchar(20) NOT NULL,
	"term_year" integer NOT NULL,
	"title" varchar(180) NOT NULL,
	"body" text DEFAULT '' NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"is_published" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
