import { env } from "../config/env.js";

export type NotificationPayload = {
  subject: string;
  text: string;
  replyTo?: string;
};

/**
 * Single choke point for outbound notifications so the provider can be swapped
 * (SMTP, AWS SES, etc.) without touching route handlers. Defaults to a console
 * log so the app is fully runnable with zero external accounts configured.
 */
export async function sendNotification(payload: NotificationPayload): Promise<void> {
  switch (env.EMAIL_PROVIDER) {
    case "smtp":
      // TODO: wire up nodemailer with SMTP_HOST/SMTP_PORT/SMTP_USER/SMTP_PASS.
      console.warn("[notify] EMAIL_PROVIDER=smtp is not implemented yet, falling back to log.");
      logNotification(payload);
      return;
    case "ses":
      // TODO: wire up @aws-sdk/client-sesv2 using AWS_REGION + SES_FROM_EMAIL.
      console.warn("[notify] EMAIL_PROVIDER=ses is not implemented yet, falling back to log.");
      logNotification(payload);
      return;
    case "none":
    default:
      logNotification(payload);
  }
}

function logNotification(payload: NotificationPayload) {
  console.log("[notify]", {
    to: env.CONTACT_EMAIL_TO ?? "(CONTACT_EMAIL_TO not set)",
    ...payload,
  });
}
