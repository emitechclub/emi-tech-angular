
import { NextResponse } from "next/server";

export const runtime = "nodejs";

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(req: Request) {
  let raw: Record<string, unknown>;
  try {
    raw = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }

  if (clean(raw.website, 200)) return NextResponse.json({ ok: true });

  const entry = {
    organisation: clean(raw.organisation, 120),
    contact: clean(raw.contact, 120),
    email: clean(raw.email, 160),
    phone: clean(raw.phone, 40),
    support: Array.isArray(raw.support) ? raw.support.map((s) => clean(s, 40)).filter(Boolean).slice(0, 6) : [],
    message: clean(raw.message, 1500),
  };

  if (!entry.organisation || !entry.contact || !EMAIL.test(entry.email)) {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }

  const url = process.env.SPONSOR_WEBHOOK_URL;
  if (!url) {
    console.warn("[sponsor] SPONSOR_WEBHOOK_URL n'est pas défini : demande non transmise.");
    return NextResponse.json({ error: "not_configured" }, { status: 503 });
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
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ ...entry, content, sentAt: new Date().toISOString() }),
    });
    if (!res.ok) throw new Error(`webhook ${res.status}`);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[sponsor] échec de l'envoi", err);
    return NextResponse.json({ error: "upstream" }, { status: 502 });
  }
}
