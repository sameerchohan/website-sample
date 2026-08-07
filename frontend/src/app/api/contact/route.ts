import { z } from "zod";

// Self-contained Next.js Route Handler for the contact form — this is what
// the live/deployed demo actually uses (Vercel serverless function, zero
// extra hosting cost). It intentionally mirrors backend/src/routes/contact.ts
// (same validation, same honeypot behavior) so the two stay interchangeable:
// this one is what a free single-app deployment uses today, and the
// standalone Express backend is what a real client's AWS deployment would
// use once this template gets reused (see the root README).

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Enter a valid email address"),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  service: z
    .enum(["roof-cleaning", "power-washing", "pressure-washing", "not-sure"])
    .optional()
    .or(z.literal("")),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(2000),
  // Hidden honeypot field: real visitors never fill this in. Bots that
  // auto-fill every field do, so a non-empty value marks it as spam. No
  // length constraint here on purpose — it must validate successfully so
  // the response looks identical to a real submission.
  company: z.string().optional().or(z.literal("")),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request body" }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json(
      { error: "Validation failed", details: parsed.error.flatten().fieldErrors },
      { status: 400 },
    );
  }

  const { company: honeypot, ...submission } = parsed.data;

  // Silently succeed on honeypot hits so bots don't learn their submission failed.
  if (honeypot) {
    return Response.json({ success: true }, { status: 201 });
  }

  // TODO: this only logs to Vercel's function logs today (Project ->
  // Deployments -> Functions in the dashboard). Wire in a free transactional
  // email provider (e.g. Resend's free tier) here to actually deliver
  // submissions to an inbox before relying on this for real leads.
  console.log("[contact]", {
    name: submission.name,
    email: submission.email,
    phone: submission.phone || undefined,
    service: submission.service || undefined,
    message: submission.message,
  });

  return Response.json({ success: true, id: crypto.randomUUID() }, { status: 201 });
}
