import express from "express";
import type { Request, Response, NextFunction } from "express";
import crypto from "crypto";
import path from "path";
import fs from "fs";
import "dotenv/config";

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === "production";

const app = express();
app.set("trust proxy", 1);
app.use(express.json({ limit: "64kb" }));

// In-memory sliding-window rate limiter for public form endpoints
const rateBuckets = new Map<string, number[]>();
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 20;

function formRateLimit(req: Request, res: Response, next: NextFunction) {
  const key = req.ip || "unknown";
  const now = Date.now();
  const timestamps = (rateBuckets.get(key) || []).filter((t) => now - t < RATE_WINDOW_MS);
  if (timestamps.length >= RATE_MAX) {
    res.status(429).json({
      error: "Too many submissions received. Please wait a few minutes before trying again.",
    });
    return;
  }
  timestamps.push(now);
  rateBuckets.set(key, timestamps);
  next();
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+\d\s().-]{7,25}$/;
const ALLOWED_EXTS = new Set(["pdf", "doc", "docx"]);

function cleanText(val: unknown, maxLen: number): string {
  if (typeof val !== "string") return "";
  return val.trim().slice(0, maxLen);
}

function isValidHttpUrl(raw: string): boolean {
  if (!raw) return true;
  try {
    const u = new URL(raw);
    return u.protocol === "http:" || u.protocol === "https:";
  } catch {
    return false;
  }
}

function makeReference(prefix: string): string {
  const code = crypto.randomBytes(3).toString("hex").toUpperCase();
  const ymd = new Date().toISOString().slice(2, 10).replace(/-/g, "");
  return `${prefix}-${ymd}-${code}`;
}

function checkHoneypot(body: Record<string, unknown>, res: Response): boolean {
  if (typeof body?.website === "string" && body.website.trim().length > 0) {
    res.status(200).json({ ok: true, referenceId: makeReference("VI") });
    return true;
  }
  return false;
}

// 1. General Contact Form
app.post("/api/contact", formRateLimit, (req: Request, res: Response) => {
  const body = (req.body || {}) as Record<string, unknown>;
  if (checkHoneypot(body, res)) return;

  const name = cleanText(body.name, 120);
  const email = cleanText(body.email, 160);
  const phone = cleanText(body.phone, 32);
  const subject = cleanText(body.subject, 160);
  const message = cleanText(body.message, 3000);

  if (!name || !EMAIL_RE.test(email) || !PHONE_RE.test(phone) || !subject || message.length < 5) {
    res.status(400).json({
      error: "Please provide a valid name, email address, phone number, subject, and message.",
    });
    return;
  }

  const referenceId = makeReference("CNT");
  res.status(200).json({
    ok: true,
    referenceId,
    routedTo: process.env.SALES_NOTIFICATION_EMAIL || "info@variolineintercool.com",
  });
});

// 2. Product Quotation Request
app.post("/api/quote", formRateLimit, (req: Request, res: Response) => {
  const body = (req.body || {}) as Record<string, unknown>;
  if (checkHoneypot(body, res)) return;

  const name = cleanText(body.name, 120);
  const email = cleanText(body.email, 160);
  const phone = cleanText(body.phone, 32);
  const message = cleanText(body.message, 3000);

  if (!name || !EMAIL_RE.test(email) || !PHONE_RE.test(phone) || message.length < 5) {
    res.status(400).json({
      error: "Please fill in your name, valid email address, phone number, and project requirements.",
    });
    return;
  }

  const referenceId = makeReference("QTE");
  res.status(200).json({
    ok: true,
    referenceId,
    routedTo: process.env.SALES_NOTIFICATION_EMAIL || "info@variolineintercool.com",
  });
});

// 3. VSERVE Service Enquiry
app.post("/api/service-enquiry", formRateLimit, (req: Request, res: Response) => {
  const body = (req.body || {}) as Record<string, unknown>;
  if (checkHoneypot(body, res)) return;

  const name = cleanText(body.name, 120);
  const company = cleanText(body.company, 140);
  const email = cleanText(body.email, 160);
  const phone = cleanText(body.phone, 32);
  const city = cleanText(body.city, 80);
  const message = cleanText(body.message, 3000);

  if (!name || !company || !EMAIL_RE.test(email) || !PHONE_RE.test(phone) || !city || message.length < 5) {
    res.status(400).json({
      error: "Please complete all required fields including name, company, valid email, phone, city, and service details.",
    });
    return;
  }

  const referenceId = makeReference("VSV");
  res.status(200).json({
    ok: true,
    referenceId,
    routedTo: process.env.SALES_NOTIFICATION_EMAIL || "info@variolineintercool.com",
  });
});

// 4. Supplier Registration / Enquiry
app.post("/api/supplier-enquiry", formRateLimit, (req: Request, res: Response) => {
  const body = (req.body || {}) as Record<string, unknown>;
  if (checkHoneypot(body, res)) return;

  const companyName = cleanText(body.companyName, 160);
  const contactPerson = cleanText(body.contactPerson, 120);
  const email = cleanText(body.email, 160);
  const phone = cleanText(body.phone, 32);
  const companyWebsite = cleanText(body.companyWebsite, 240);
  const message = cleanText(body.message, 3000);
  const attachmentName = cleanText(body.attachmentName, 180);
  const attachmentSize = typeof body.attachmentSize === "number" ? body.attachmentSize : 0;

  if (!companyName || !contactPerson || !EMAIL_RE.test(email) || !PHONE_RE.test(phone) || message.length < 5) {
    res.status(400).json({
      error: "Please provide company name, contact person, valid email, phone number, and supply details.",
    });
    return;
  }

  if (companyWebsite && !isValidHttpUrl(companyWebsite)) {
    res.status(400).json({
      error: "Company website must be a valid http:// or https:// URL.",
    });
    return;
  }

  if (attachmentName) {
    const ext = attachmentName.split(".").pop()?.toLowerCase() || "";
    if (!ALLOWED_EXTS.has(ext) || attachmentSize > 5 * 1024 * 1024) {
      res.status(400).json({
        error: "Attachment must be a PDF, DOC, or DOCX file under 5 MB.",
      });
      return;
    }
  }

  const referenceId = makeReference("SUP");
  res.status(200).json({
    ok: true,
    referenceId,
    routedTo: process.env.SALES_NOTIFICATION_EMAIL || "info@variolineintercool.com",
  });
});

// 5. Careers / Job Application
app.post("/api/career-application", formRateLimit, (req: Request, res: Response) => {
  const body = (req.body || {}) as Record<string, unknown>;
  if (checkHoneypot(body, res)) return;

  const fullName = cleanText(body.fullName, 120);
  const email = cleanText(body.email, 160);
  const phone = cleanText(body.phone, 32);
  const position = cleanText(body.position, 140);
  const subject = cleanText(body.subject, 160);
  const cvFileName = cleanText(body.cvFileName, 180);
  const cvFileSize = typeof body.cvFileSize === "number" ? body.cvFileSize : 0;

  if (!fullName || !EMAIL_RE.test(email) || !PHONE_RE.test(phone) || !position || !subject) {
    res.status(400).json({
      error: "Please complete all required application fields with a valid email and phone number.",
    });
    return;
  }

  const ext = cvFileName.split(".").pop()?.toLowerCase() || "";
  if (!cvFileName || !ALLOWED_EXTS.has(ext) || cvFileSize <= 0 || cvFileSize > 5 * 1024 * 1024) {
    res.status(400).json({
      error: "Please upload a valid CV document in PDF, DOC, or DOCX format under 5 MB.",
    });
    return;
  }

  const referenceId = makeReference("HR");
  res.status(200).json({
    ok: true,
    referenceId,
    routedTo: process.env.HR_NOTIFICATION_EMAIL || "hr@variolineintercool.com",
  });
});

async function startServer() {
  if (!isProd) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), "dist");
    app.use(express.static(distDir));
    app.get("*", (_req, res) => {
      const indexPath = path.join(distDir, "index.html");
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(404).send("Application build not found.");
      }
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Varioline Intercool server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
