import "server-only";

import { Resend } from "resend";
import { env } from "@/lib/env";

export async function sendEmail({
  to,
  subject,
  html
}: {
  to: string | string[];
  subject: string;
  html: string;
}) {
  if (!env.resendApiKey) {
    console.info("[email skipped]", { to, subject });
    return;
  }
  const resend = new Resend(env.resendApiKey);
  await resend.emails.send({
    from: "Piano Studio <studio@rjohnsonpiano.com>",
    to,
    subject,
    html
  });
}
