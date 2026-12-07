import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import nodemailer from "nodemailer";

const {
  PORT = 8787,
  SMTP_HOST = "smtp.gmail.com",
  SMTP_PORT = "465",
  SMTP_USER,
  SMTP_PASS,
  MAIL_TO = SMTP_USER,
  ALLOWED_ORIGINS = "",
  TRUST_PROXY = "0",
} = process.env;

if (!SMTP_USER || !SMTP_PASS) {
  console.error("Missing SMTP_USER or SMTP_PASS. Copy .env.example to .env and fill it in.");
  process.exit(1);
}

const origins = ALLOWED_ORIGINS.split(",").map((s) => s.trim()).filter(Boolean);

const transporter = nodemailer.createTransport({
  host: SMTP_HOST,
  port: Number(SMTP_PORT),
  secure: Number(SMTP_PORT) === 465,
  auth: { user: SMTP_USER, pass: SMTP_PASS },
});

const app = express();
if (TRUST_PROXY === "1") app.set("trust proxy", 1);
app.disable("x-powered-by");
app.use(helmet());
app.use(express.json({ limit: "10kb" }));
app.use(
  cors({
    origin: (origin, cb) => cb(null, !origin || origins.includes(origin)),
    methods: ["POST"],
  })
);

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { ok: false, error: "Too many messages. Please try again later." },
});

const esc = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const oneLine = (s) => s.replace(/[\r\n]+/g, " ").trim();
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

app.get("/health", (_req, res) => res.json({ ok: true }));

app.post("/api/contact", limiter, async (req, res) => {
  const b = req.body || {};
  // Honeypot: real users never fill this. Pretend success so bots learn nothing.
  if (typeof b.website === "string" && b.website.trim() !== "") return res.json({ ok: true });

  const name = typeof b.name === "string" ? oneLine(b.name) : "";
  const email = typeof b.email === "string" ? oneLine(b.email) : "";
  const message = typeof b.message === "string" ? b.message.trim() : "";

  if (!name || name.length > 100) return res.status(400).json({ ok: false, error: "Please enter your name." });
  if (!emailRe.test(email) || email.length > 200) return res.status(400).json({ ok: false, error: "Please enter a valid email." });
  if (message.length < 5 || message.length > 5000) return res.status(400).json({ ok: false, error: "Message must be 5 to 5000 characters." });

  try {
    await transporter.sendMail({
      from: `"Portfolio contact" <${SMTP_USER}>`,
      to: MAIL_TO,
      replyTo: `"${name.replace(/"/g, "")}" <${email}>`,
      subject: `Portfolio message from ${name}`.slice(0, 150),
      text: `${message}\n\n--\n${name} <${email}>`,
      html: `<p>${esc(message).replace(/\n/g, "<br>")}</p><hr><p><b>${esc(name)}</b> &lt;${esc(email)}&gt;</p>`,
    });
    res.json({ ok: true });
  } catch (err) {
    console.error("sendMail failed:", err.message);
    res.status(502).json({ ok: false, error: "Could not send the message right now." });
  }
});

app.use((_req, res) => res.status(404).json({ ok: false, error: "Not found" }));

app.listen(PORT, () => console.log(`Contact server listening on :${PORT}`));
