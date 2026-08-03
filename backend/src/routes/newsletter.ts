import { Router } from "express";
import { z } from "zod";
import { env } from "../config/env.js";
import { sendNotification } from "../lib/notify.js";
import { SubmissionStore } from "../lib/submissionStore.js";

export const newsletterRouter = Router();

const newsletterSchema = z.object({
  email: z.string().trim().email("Enter a valid email address"),
});

const newsletterStore = new SubmissionStore<{ email: string }>();

newsletterRouter.post("/", async (req, res, next) => {
  try {
    const { email } = newsletterSchema.parse(req.body);

    const existing = newsletterStore.list().find((s) => s.data.email === email);
    if (existing) {
      res.status(200).json({ success: true, alreadySubscribed: true });
      return;
    }

    const submission = newsletterStore.add({ email });

    await sendNotification({
      subject: "New newsletter signup",
      text: `New signup: ${email}`,
    });

    // TODO: replace with a real ESP integration (Mailchimp, SES + SNS, etc.)
    res.status(201).json({ success: true, id: submission.id });
  } catch (err) {
    next(err);
  }
});

// Dev-only helper to confirm signups are landing. Remove or protect behind auth in production.
newsletterRouter.get("/", (_req, res) => {
  if (env.NODE_ENV === "production") {
    res.status(404).end();
    return;
  }
  res.json(newsletterStore.list());
});
