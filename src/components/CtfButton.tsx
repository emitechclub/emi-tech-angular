"use client";

export function CtfButton({ label }: { label: string }) {
  const tryCtf = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("terminal")?.scrollIntoView({ behavior: reduced ? "instant" : "smooth", block: "center" });
    window.dispatchEvent(new CustomEvent("emitech:run", { detail: "ctf" }));
  };

  return (
    <button type="button" className="btn btn-primary" onClick={tryCtf}>
      {label}
    </button>
  );
}
