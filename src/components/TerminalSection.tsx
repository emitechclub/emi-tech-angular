import type { Dict } from "@/i18n/dictionaries";
import { Terminal } from "./Terminal";

export function TerminalSection({ t }: { t: Dict }) {
  const s = t.terminalSection;
  return (
    <section id="terminal-demo" className="section terminal-section">
      <div className="container terminal-layout">
        <div className="prose">
          <h2>{s.title}</h2>
          <p>
            {s.before}
            <code>{s.help}</code>
            {s.middle}
            <code>{s.ctf}</code>
            {s.after}
          </p>
        </div>
        <Terminal t={t.terminal} />
      </div>
    </section>
  );
}
