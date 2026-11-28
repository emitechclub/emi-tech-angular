import type { Dict } from "@/i18n/dictionaries";

function Set({ words }: { words: string[] }) {
  return (
    <div className="marquee-set">
      {Array.from({ length: 4 }).flatMap((_, r) =>
        words.map((w) => (
          <span key={`${r}-${w}`}>
            {w} <i aria-hidden="true">✳</i>
          </span>
        )),
      )}
    </div>
  );
}

export function Marquee({ t }: { t: Dict["marquee"] }) {
  return (
    <div className="marquee" aria-label={t.label} data-intro="6">
      <div className="marquee-track" aria-hidden="true">
        <Set words={t.words} />
        <Set words={t.words} />
      </div>
    </div>
  );
}
