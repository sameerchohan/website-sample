import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
  PORT: z.coerce.number().default(4000),

  // Comma-separated list of origins allowed to call this API (the deployed frontend URL(s)).
  CORS_ORIGIN: z.string().default("http://localhost:3000"),

  // Where form submissions get sent once an email provider is wired up.
  CONTACT_EMAIL_TO: z.union([z.literal(""), z.string().email()]).optional(),

  // "none" just logs submissions to the console/store — swap to "smtp" or "ses" when ready.
  EMAIL_PROVIDER: z.enum(["none", "smtp", "ses"]).default("none"),

  SMTP_HOST: z.string().optional(),
  SMTP_PORT: z.coerce.number().optional(),
  SMTP_USER: z.string().optional(),
  SMTP_PASS: z.string().optional(),

  AWS_REGION: z.string().default("us-east-1"),
  SES_FROM_EMAIL: z.union([z.literal(""), z.string().email()]).optional(),

  RATE_LIMIT_WINDOW_MS: z.coerce.number().default(15 * 60 * 1000),
  RATE_LIMIT_MAX: z.coerce.number().default(20),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error("Invalid environment configuration:", parsed.error.flatten().fieldErrors);
  throw new Error("Invalid environment configuration");
}

export const env = parsed.data;

export const corsOrigins = env.CORS_ORIGIN.split(",").map((origin) => origin.trim());
