"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CTF_CHALLENGE } from "@/data/site";
import { fmt } from "@/i18n/config";
import type { Dict } from "@/i18n/dictionaries";

type Kind = "cmd" | "out" | "ok" | "err" | "dim" | "link" | "code";
type LineData = { kind: Kind; text: string; href?: string };
type Line = LineData & { id: number };
type Result = { lines: LineData[]; clear?: boolean };
type T = Dict["terminal"];

const out = (text: string): LineData => ({ kind: "out", text });
const dim = (text: string): LineData => ({ kind: "dim", text });

function b64(value: string): string | null {
  try {
    return btoa(value);
  } catch {
    return null;
  }
}

/** Les commandes marchent en français comme en anglais ; seules les réponses changent de langue. */
function execute(input: string, t: T): Result {
  const raw = input.trim();
  const [cmd = ""] = raw.split(/\s+/);
  const name = cmd.toLowerCase();

  if (/^emi\{.*\}$/i.test(raw)) {
    return b64(raw) === CTF_CHALLENGE
      ? {
          lines: [
            { kind: "ok", text: t.flagOk },
            out(t.welcome),
            { kind: "link", text: t.joinLink, href: "#rejoindre" },
          ],
        }
      : { lines: [{ kind: "err", text: t.flagBad }] };
  }

  switch (name) {
    case "help":
      return { lines: [out(t.helpTitle), ...t.helpLines.map(out)] };
    case "club":
    case "about":
      return { lines: [out(t.about1), out(t.about2)] };
    case "ls":
    case "domaines":
    case "domains":
      return { lines: [out(t.dirs), { kind: "link", text: t.domainsLink, href: "#domaines" }] };
    case "bureau":
    case "team":
      return { lines: [{ kind: "link", text: t.teamLink, href: "#bureau" }] };
    case "rejoindre":
    case "join":
      return { lines: [{ kind: "link", text: t.joinSection, href: "#rejoindre" }] };
    case "ctf":
      return {
        lines: [out(t.ctf1), out(t.ctf2), { kind: "code", text: CTF_CHALLENGE }, dim(t.ctfFormat)],
      };
    case "hint":
      return { lines: [out(t.hint1), dim(t.hint2)] };
    case "clear":
      return { lines: [], clear: true };
    case "sudo":
      return { lines: [{ kind: "err", text: t.sudo }] };
    default:
      return { lines: [{ kind: "err", text: fmt(t.notFound, { cmd }) }] };
  }
}

export function Terminal({ t }: { t: T }) {
  const BOOT = useMemo(
    () => [
      { cmd: "club", out: execute("club", t).lines },
      { cmd: t.bootLs, out: execute("domaines", t).lines.slice(0, 1) },
    ],
    [t],
  );
  const BOOT_END = useMemo<LineData[]>(() => [dim(t.bootEnd)], [t]);
  const [lines, setLines] = useState<Line[]>([]);
  const [typing, setTyping] = useState("");
  const [booting, setBooting] = useState(true);
  const [value, setValue] = useState("");
  const id = useRef(0);
  const history = useRef<string[]>([]);
  const cursor = useRef(-1);
  const boot = useRef({ cancelled: false });
  const outRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const push = useCallback((items: LineData[]) => {
    setLines((prev) => [...prev, ...items.map((l) => ({ ...l, id: id.current++ }))].slice(-150));
  }, []);

  const commitBoot = useCallback(() => {
    setLines(
      [...BOOT.flatMap((s) => [{ kind: "cmd" as const, text: s.cmd }, ...s.out]), ...BOOT_END].map((l) => ({
        ...l,
        id: id.current++,
      })),
    );
    setTyping("");
    setBooting(false);
  }, [BOOT, BOOT_END]);

  useEffect(() => {
    const state = { cancelled: false };
    boot.current = state;
    const timers: number[] = [];
    const wait = (ms: number) => new Promise<void>((r) => timers.push(window.setTimeout(r, ms)));
    setLines([]);
    setBooting(true);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      commitBoot();
      return;
    }

    const begin = async () => {
      await wait(300);
      for (const step of BOOT) {
        for (let i = 1; i <= step.cmd.length; i++) {
          await wait(55);
          if (state.cancelled) return;
          setTyping(step.cmd.slice(0, i));
        }
        await wait(320);
        if (state.cancelled) return;
        setTyping("");
        push([{ kind: "cmd", text: step.cmd }, ...step.out]);
        await wait(700);
        if (state.cancelled) return;
      }
      push(BOOT_END);
      setBooting(false);
    };

    // La démo se joue quand le terminal arrive à l'écran, pas pendant le chargement de la page.
    const target = document.getElementById("terminal");
    let io: IntersectionObserver | undefined;
    if (target && "IntersectionObserver" in window) {
      io = new IntersectionObserver(
        ([entry]) => {
          if (!entry?.isIntersecting) return;
          io?.disconnect();
          void begin();
        },
        { threshold: 0.35 },
      );
      io.observe(target);
    } else {
      void begin();
    }

    return () => {
      state.cancelled = true;
      io?.disconnect();
      timers.forEach(window.clearTimeout);
    };
  }, [push, commitBoot, BOOT, BOOT_END]);

  const run = useCallback(
    (command: string) => {
      const input = command.trim();
      if (!input) return;
      boot.current.cancelled = true;
      setBooting(false);
      setTyping("");
      history.current.push(input);
      cursor.current = -1;
      const result = execute(input, t);
      if (result.clear) {
        setLines([]);
        return;
      }
      push([{ kind: "cmd", text: input }, ...result.lines]);
    },
    [push, t],
  );

  useEffect(() => {
    const onRun = (e: Event) => {
      run(String((e as CustomEvent).detail ?? ""));
      requestAnimationFrame(() => inputRef.current?.focus({ preventScroll: true }));
    };
    window.addEventListener("emitech:run", onRun);
    return () => window.removeEventListener("emitech:run", onRun);
  }, [run]);

  useEffect(() => {
    const el = outRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines, typing]);

  const skipBoot = () => {
    if (!booting) return;
    boot.current.cancelled = true;
    commitBoot();
  };

  return (
    <div className="terminal" id="terminal" role="region" aria-label={t.region}>
      <div className="terminal-bar">
        <span className="terminal-mark" aria-hidden="true" />
        <span>emitech@emi:~</span>
      </div>
      <div
        className="terminal-body"
        onClick={() => {
          skipBoot();
          requestAnimationFrame(() => inputRef.current?.focus({ preventScroll: true }));
        }}
      >
        <div className="terminal-out" ref={outRef} role="log" aria-live="polite">
          {lines.map((l) =>
            l.kind === "cmd" ? (
              <div key={l.id} className="t-line t-cmd">
                <span className="t-prompt" aria-hidden="true">
                  &gt;
                </span>
                {l.text}
              </div>
            ) : l.kind === "link" ? (
              <div key={l.id} className="t-line">
                <a className="t-link" href={l.href}>
                  {l.text}
                </a>
              </div>
            ) : (
              <div key={l.id} className={`t-line t-${l.kind}`}>
                {l.text}
              </div>
            ),
          )}
        </div>
        <form
          className="terminal-input"
          onSubmit={(e) => {
            e.preventDefault();
            run(value);
            setValue("");
          }}
        >
          <span className="t-prompt" aria-hidden="true">
            &gt;
          </span>
          {booting ? (
            <span className="t-typed" aria-hidden="true">
              {typing}
              <i className="t-caret" />
            </span>
          ) : (
            <input
              ref={inputRef}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={(e) => {
                const h = history.current;
                if (e.key === "ArrowUp" && h.length) {
                  e.preventDefault();
                  cursor.current = cursor.current < 0 ? h.length - 1 : Math.max(0, cursor.current - 1);
                  setValue(h[cursor.current]);
                } else if (e.key === "ArrowDown" && cursor.current >= 0) {
                  e.preventDefault();
                  cursor.current += 1;
                  setValue(cursor.current >= h.length ? "" : h[cursor.current]);
                  if (cursor.current >= h.length) cursor.current = -1;
                }
              }}
              aria-label={t.input}
              autoCapitalize="off"
              autoCorrect="off"
              autoComplete="off"
              spellCheck={false}
              placeholder="help"
            />
          )}
        </form>
      </div>
      <div className="terminal-chips" aria-label={t.chipsLabel}>
        {t.chips.map((c) => (
          <button key={c} type="button" onClick={() => run(c)}>
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}
