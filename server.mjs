import express from "express";
import {resolve} from "node:path";

const clean = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

async function sponsor(req, res) {
  const raw = req.body;
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return res.status(400).json({ error: "invalid" });
  }

  if (clean(raw.website, 200)) return res.json({ ok: true });

  const entry = {
    organisation: clean(raw.organisation, 120),
    contact: clean(raw.contact, 120),
    email: clean(raw.email, 160),
    phone: clean(raw.phone, 40),
    support: Array.isArray(raw.support) ? raw.support.map((s) => clean(s, 40)).filter(Boolean).slice(0, 6) : [],
    message: clean(raw.message, 1500),
  };

  if (!entry.organisation || !entry.contact || !EMAIL.test(entry.email)) {
    return res.status(400).json({ error: "invalid" });
  }

  const url = process.env.SPONSOR_WEBHOOK_URL;
  if (!url) {
    console.warn("[sponsor] SPONSOR_WEBHOOK_URL n'est pas défini : demande non transmise.");
    return res.status(503).json({ error: "not_configured" });
  }

  const content = [
    "Nouvelle demande de partenariat (site EMI Tech)",
    `Organisation : ${entry.organisation}`,
    `Contact : ${entry.contact} <${entry.email}>`,
    entry.phone && `Téléphone : ${entry.phone}`,
    entry.support.length > 0 && `Soutien : ${entry.support.join(", ")}`,
    entry.message && `Message : ${entry.message}`,
  ]
    .filter(Boolean)
    .join("\n");

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ ...entry, content, sentAt: new Date().toISOString() }),
    });
    if (!response.ok) throw new Error(`webhook ${response.status}`);
    return res.json({ ok: true });
  } catch (err) {
    console.error("[sponsor] échec de l'envoi");
    return res.status(502).json({ error: "upstream" });
  }
}

const app = express();
const root = resolve("dist/emitech/browser");
app.post("/api/sponsor", express.json({limit: "16kb"}), sponsor);
app.get("/", (req, res) => res.redirect(req.acceptsLanguages("fr", "en") === "en" ? "/en" : "/fr"));
app.get(["/fr", "/en"], (_, res) => res.sendFile(resolve(root, "index.html")));
app.use(express.static(root));
app.listen(Number(process.env.PORT || 3000), process.env.HOST || "127.0.0.1");
