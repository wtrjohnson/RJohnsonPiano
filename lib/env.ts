const teacherEmail = process.env.TEACHER_EMAIL ?? "r@renej.us";

function parseEmailList(value: string | undefined, fallbackEmail: string) {
  const emails = value
    ?.split(/[,\n;]/)
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);

  return Array.from(new Set([...(emails ?? []), fallbackEmail.toLowerCase()]));
}

function parseOptionalEmailList(value: string | undefined) {
  return Array.from(
    new Set(
      (value ?? "")
        .split(/[,\n;]/)
        .map((email) => email.trim().toLowerCase())
        .filter(Boolean)
    )
  );
}

function parsePrivateKey(value: string | undefined) {
  if (!value) {
    return undefined;
  }

  return value
    .trim()
    .replace(/^['"]|['"]$/g, "")
    .replace(/\\n/g, "\n");
}

export const env = {
  databaseUrl: process.env.DATABASE_URL,
  resendApiKey: process.env.RESEND_API_KEY,
  authSecret: process.env.AUTH_SECRET ?? "local-dev-secret-change-me",
  adminAccessCode: process.env.ADMIN_ACCESS_CODE,
  teacherEmail,
  adminEmails: parseEmailList(process.env.ADMIN_EMAILS, teacherEmail),
  notificationEmail: process.env.NOTIFICATION_EMAIL ?? "r@renej.us",
  contactFormRecipients: parseOptionalEmailList(process.env.CONTACT_FORM_RECIPIENTS).length
    ? parseOptionalEmailList(process.env.CONTACT_FORM_RECIPIENTS)
    : [process.env.NOTIFICATION_EMAIL ?? "r@renej.us"],
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID,
  gaPropertyId: process.env.GA_PROPERTY_ID,
  googleClientEmail: process.env.GOOGLE_CLIENT_EMAIL,
  googlePrivateKey: parsePrivateKey(process.env.GOOGLE_PRIVATE_KEY),
  googleSiteVerification: process.env.GOOGLE_SITE_VERIFICATION
};

export function hasDatabase() {
  return Boolean(env.databaseUrl);
}

export function isApprovedAdminEmail(email: string) {
  return env.adminEmails.includes(email.trim().toLowerCase());
}
