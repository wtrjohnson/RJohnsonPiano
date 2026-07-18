CREATE TABLE "page_content" (
	"id" serial PRIMARY KEY NOT NULL,
	"page_key" varchar(80) NOT NULL,
	"field_key" varchar(120) NOT NULL,
	"value" text DEFAULT '' NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX "page_content_page_field_idx" ON "page_content" USING btree ("page_key","field_key");