import Link from "next/link";
import type { ReactNode } from "react";

/** the top of every page but the first. No scroll-in: it is already on screen. */
export function PageIntro({ title, lead, aside }: { title: ReactNode; lead?: string; /** a visual beside the words on wide screens */ aside?: ReactNode }) {
  return (
    <header className={`wrap${aside ? " intro-split" : ""}`} style={{ paddingBlock: "clamp(40px, 8vh, 96px) clamp(32px, 5vw, 64px)" }}>
      <div>
        <Link href="/" className="link-underline" style={{ fontSize: 15, color: "var(--muted)" }}>← Home</Link>
        <h1 className="display" style={{ fontWeight: 500, fontSize: "clamp(44px, 7.4vw, 116px)", margin: "28px 0 0", maxWidth: "10em" }}>{title}</h1>
        {lead && <p style={{ fontSize: "clamp(18px, 1.7vw, 24px)", lineHeight: 1.45, color: "var(--muted)", margin: "24px 0 0", maxWidth: "30em" }}>{lead}</p>}
      </div>
      {aside && <div style={{ minWidth: 0 }}>{aside}</div>}
      <style>{`
        @media (min-width: 900px) { .intro-split { display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); gap: 40px; align-items: center; } }
        @media (max-width: 899px) { .intro-split > div + div { margin-top: 32px; } }
      `}</style>
    </header>
  );
}
