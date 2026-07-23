# Piano Studio of Rene Johnson

Next.js website for a piano studio, built for Vercel with Neon/Postgres and Resend.

## Features

- Public pages for lessons, teacher background, blog, events, policies, theory resources, contact, and tuition receipts.
- Interest form that emails the teacher and stores leads when `DATABASE_URL` is configured.
- Printable receipt calculator for semester lesson contracts and fees.
- Teacher-only admin area for blog posts, events, policies, tuition settings, resources, testimonials, and leads.
- Local fallback seed content so public pages render before Neon is connected.

## Setup

```bash
npm install
cp .env.example .env.local
npm run db:generate
npm run db:migrate
npm run db:seed
npm run dev
```

Required environment variables:

- `DATABASE_URL`: Neon Postgres connection string.
- `RESEND_API_KEY`: Resend API key for lead notifications and magic links.
- `AUTH_SECRET`: long random string used to hash auth tokens.
- `TEACHER_EMAIL`: approved admin email, default `r@renej.us`.
- `NOTIFICATION_EMAIL`: general notification recipient, default `r@renej.us`.
- `CONTACT_FORM_RECIPIENTS`: comma-separated contact form recipients, such as `you@example.com,client@example.com`. Falls back to `NOTIFICATION_EMAIL`.
- `NEXT_PUBLIC_SITE_URL`: canonical app URL for magic links.
- `NEXT_PUBLIC_GA_MEASUREMENT_ID`: optional Google Analytics measurement ID from the current site.
- `GA_PROPERTY_ID`: optional GA4 property ID used for admin analytics reports.
- `GOOGLE_CLIENT_EMAIL`: optional Google service account email with GA4 viewer access.
- `GOOGLE_PRIVATE_KEY`: optional Google service account private key for GA4 Data API reads.
- `GOOGLE_SITE_VERIFICATION`: optional Google Search Console verification token.
- `MAINTENANCE_MODE`: set to `true` to show the maintenance screen on public pages while keeping `/admin` available.

If `DATABASE_URL` is not set, the public website uses built-in starter content and the admin login shows a local dev sign-in button. Admin mutations require a database.

## Maintenance mode

Set `MAINTENANCE_MODE=true` in Vercel and redeploy to show the maintenance screen during a domain transition. Public pages will display `/maintenance`, while `/admin`, admin API routes, and static assets remain available. Remove the variable or set it to `false` and redeploy when the site should go live again.
