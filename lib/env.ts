export const env = {
  databaseUrl: process.env.DATABASE_URL,
  resendApiKey: process.env.RESEND_API_KEY,
  authSecret: process.env.AUTH_SECRET ?? "local-dev-secret-change-me",
  adminAccessCode: process.env.ADMIN_ACCESS_CODE,
  teacherEmail: process.env.TEACHER_EMAIL ?? "r@renej.us",
  notificationEmail: process.env.NOTIFICATION_EMAIL ?? "r@renej.us",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
};

export function hasDatabase() {
  return Boolean(env.databaseUrl);
}
