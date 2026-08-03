import { Router } from "express";
import { z } from "zod";
import { env } from "../config/env.js";
import { sendNotification } from "../lib/notify.js";
import { SubmissionStore } from "../lib/submissionStore.js";

export const contactRouter = Router();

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

export type ContactSubmission = z.infer<typeof contactSchema>;

const contactStore = new SubmissionStore<Omit<ContactSubmission, "company">>();

contactRouter.post("/", async (req, res, next) => {
  try {
    const parsed = contactSchema.parse(req.body);
    const { company: _honeypot, ...submissionData } = parsed;

    // Silently succeed on honeypot hits so bots don't learn their submission failed.
    if (_honeypot) {
      res.status(201).json({ success: true });
      return;
    }

    const submission = contactStore.add(submissionData);

    await sendNotification({
      subject: `New contact form submission from ${submissionData.name}`,
      text: [
        `Name: ${submissionData.name}`,
        `Email: ${submissionData.email}`,
        submissionData.phone ? `Phone: ${submissionData.phone}` : null,
        submissionData.service ? `Service: ${submissionData.service}` : null,
        "",
        submissionData.message,
      ]
        .filter(Boolean)
        .join("\n"),
      replyTo: submissionData.email,
    });

    res.status(201).json({ success: true, id: submission.id });
  } catch (err) {
    next(err);
  }
});

// Dev-only helper to confirm submissions are landing (nothing sensitive, in-memory only).
// Remove or protect behind auth before shipping to production.
contactRouter.get("/", (_req, res) => {
  if (env.NODE_ENV === "production") {
    res.status(404).end();
    return;
  }
  res.json(contactStore.list());
});
