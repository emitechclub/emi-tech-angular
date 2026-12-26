"use client";

import { useEffect, useRef, useState } from "react";
import { mailto } from "@/data/site";
import { fmt } from "@/i18n/config";
import type { Dict } from "@/i18n/dictionaries";

type Status = "idle" | "sending" | "sent" | "mail" | "draft" | "error";
type Payload = {
  organisation: string;
  contact: string;
  email: string;
  phone: string;
  support: string[];
  message: string;
  website: string;
};

function summary(p: Payload, l: Dict["sponsor"]["summary"]) {
  const lines = [`${l.organisation} : ${p.organisation}`, `${l.contact} : ${p.contact}`, `${l.email} : ${p.email}`];
  if (p.phone) lines.push(`${l.phone} : ${p.phone}`);
  if (p.support.length) lines.push(`${l.support} : ${p.support.join(", ")}`);
  if (p.message) lines.push("", p.message);
  return lines.join("\n");
}

/** Bouton à placer n'importe où : il ouvre le formulaire de partenariat. */
export function SponsorButton({
  className = "btn btn-primary",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event("emitech:sponsor"))}>
      {children}
    </button>
  );
}

/** Le formulaire (une seule instance dans la page). */
export function SponsorDialog({ t }: { t: Dict["sponsor"] }) {
  const ref = useRef<HTMLDialogElement>(null);
  const pressedOnBackdrop = useRef(false);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [draft, setDraft] = useState("");

  useEffect(() => {
    const open = () => {
      setStatus("idle");
      setError("");
      setDraft("");
      if (ref.current && !ref.current.open) ref.current.showModal();
    };
    window.addEventListener("emitech:sponsor", open);
    return () => window.removeEventListener("emitech:sponsor", open);
  }, []);

  const close = () => ref.current?.close();

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const text = (k: string) => String(data.get(k) ?? "").trim();
    const payload: Payload = {
      organisation: text("organisation"),
      contact: text("contact"),
      email: text("email"),
      phone: text("phone"),
      support: data.getAll("support").map(String),
      message: text("message"),
      website: text("website"), // champ piège : reste vide pour un humain
    };

    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/sponsor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        setStatus("sent");
        return;
      }
      if (res.status === 503) {
        // Pas de destination configurée côté serveur : on se rabat sur l'e-mail du club s'il existe.
        const message = summary(payload, t.summary);
        const href = mailto(fmt(t.mailSubject, { org: payload.organisation }), message);
        if (href) {
          window.location.href = href;
          setStatus("mail");
          return;
        }
        setDraft(message);
        setStatus("draft");
        return;
      }
      const body = (await res.json().catch(() => ({}))) as { error?: string };
      setError(body.error === "invalid" ? t.errInvalid : t.errServer);
      setStatus("error");
    } catch {
      setError(t.errNetwork);
      setStatus("error");
    }
  };

  const done = status === "sent" || status === "mail";

  return (
    <dialog
      ref={ref}
      className="dialog"
      aria-labelledby="sponsor-title"
      onMouseDown={(e) => {
        pressedOnBackdrop.current = e.target === e.currentTarget;
      }}
      onClick={(e) => {
        if (pressedOnBackdrop.current && e.target === e.currentTarget) close();
      }}
    >
      <div className="dialog-head">
        <div>
          <h2 id="sponsor-title">{t.title}</h2>
          <p>{t.intro}</p>
        </div>
        <button type="button" className="dialog-close" aria-label={t.close} onClick={close}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>

      {status === "draft" ? (
        <div className="dialog-done" role="status">
          <h3>{t.draftTitle}</h3>
          <p>{t.draftText}</p>
          <a className="btn btn-primary" download="EMI-Tech.txt"
            href={`data:text/plain;charset=utf-8,${encodeURIComponent(draft)}`}>
            {t.download}
          </a>
          <button type="button" className="btn btn-ghost" onClick={close}>{t.done}</button>
        </div>
      ) : done ? (
        <div className="dialog-done" role="status">
          <h3>{status === "sent" ? t.sentTitle : t.mailTitle}</h3>
          <p>{status === "sent" ? t.sentText : t.mailText}</p>
          <button type="button" className="btn btn-primary" onClick={close}>
            {t.done}
          </button>
        </div>
      ) : (
        <form className="form" onSubmit={submit}>
          <div className="field-row">
            <div className="field">
              <label htmlFor="sp-org">{t.organisation}</label>
              <input id="sp-org" name="organisation" required maxLength={120} autoComplete="organization" />
            </div>
            <div className="field">
              <label htmlFor="sp-contact">{t.contact}</label>
              <input id="sp-contact" name="contact" required maxLength={120} autoComplete="name" />
            </div>
          </div>
          <div className="field-row">
            <div className="field">
              <label htmlFor="sp-email">{t.email}</label>
              <input id="sp-email" name="email" type="email" required maxLength={160} autoComplete="email" />
            </div>
            <div className="field">
              <label htmlFor="sp-phone">{t.phone}</label>
              <input id="sp-phone" name="phone" type="tel" maxLength={40} autoComplete="tel" />
            </div>
          </div>

          <fieldset className="field checks-field">
            <legend>{t.support}</legend>
            <div className="checks">
              {t.options.map((s) => (
                <label key={s} className="check">
                  <input type="checkbox" name="support" value={s} />
                  <span>{s}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="field">
            <label htmlFor="sp-message">{t.message}</label>
            <textarea id="sp-message" name="message" rows={4} maxLength={1500} />
          </div>

          <div className="hp" aria-hidden="true">
            <label htmlFor="sp-website">{t.honeypot}</label>
            <input id="sp-website" name="website" tabIndex={-1} autoComplete="off" />
          </div>

          {status === "error" && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}

          <div className="form-actions">
            <button type="submit" className="btn btn-primary" disabled={status === "sending"}>
              {status === "sending" ? t.sending : t.submit}
            </button>
            <button type="button" className="btn btn-ghost" onClick={close}>
              {t.cancel}
            </button>
          </div>
        </form>
      )}
    </dialog>
  );
}
