"use client";

export function CtfButton({ label }: { label: string }) {
  const tryCtf = () => {
    document.getElementById("terminal")?.scrollIntoView({ behavior: "smooth", block: "center" });
    window.dispatchEvent(new CustomEvent("emitech:run", { detail: "ctf" }));
  };

  return (
    <button type="button" className="btn btn-primary" onClick={tryCtf}>
      {label}
    </button>
  );
}
