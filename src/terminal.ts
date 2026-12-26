import { CTF_CHALLENGE } from "./data/site";
import { fmt } from "./i18n/config";
import type { Dict } from "./i18n/dictionaries";

type Kind = "cmd" | "out" | "ok" | "err" | "dim" | "link" | "code";
export type LineData = { kind: Kind; text: string; href?: string };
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
export function execute(input: string, t: T): Result {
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
