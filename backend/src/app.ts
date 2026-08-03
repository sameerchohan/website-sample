import compression from "compression";
import cors from "cors";
import express from "express";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import morgan from "morgan";
import { corsOrigins, env } from "./config/env.js";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler.js";
import { contactRouter } from "./routes/contact.js";
import { healthRouter } from "./routes/health.js";
import { newsletterRouter } from "./routes/newsletter.js";

export function createApp() {
  const app = express();

  app.use(helmet());
  app.use(compression());
  app.use(
    cors({
      origin: corsOrigins,
      methods: ["GET", "POST"],
    }),
  );
  app.use(express.json({ limit: "10kb" }));
  app.use(morgan(env.NODE_ENV === "production" ? "combined" : "dev"));

  const formLimiter = rateLimit({
    windowMs: env.RATE_LIMIT_WINDOW_MS,
    max: env.RATE_LIMIT_MAX,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: "Too many requests, please try again later." },
  });

  app.use("/api/health", healthRouter);
  app.use("/api/contact", formLimiter, contactRouter);
  app.use("/api/newsletter", formLimiter, newsletterRouter);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
