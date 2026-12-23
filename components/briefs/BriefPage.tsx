import Link from "next/link";
import type { Brief } from "@/content/briefs";
import { briefs } from "@/content/briefs";
import { Reveal } from "@/components/Reveal";
import { BriefRoom } from "./BriefRoom";

/** a brief's own page: the same room as on the homepage, then the deck's argument in order */
export function BriefPage({ brief }: { brief: Brief }) {
  return (
    <>
      <div className="wrap" style={{ paddingBlock: "clamp(28px, 5vh, 56px) 8px" }}>
        <Link href="/#briefs" className="link-underline" style={{ fontSize: 15, color: "var(--muted)" }}>
          ← All briefs
        </Link>
      </div>

      <BriefRoom brief={brief} detail />

      <section className="wrap" style={{ paddingBlock: "clamp(64px, 9vw, 140px)" }}>
        <Reveal>
          <h2 className="display" style={{ fontWeight: 500, fontSize: "clamp(34px, 5vw, 78px)", margin: "0 0 clamp(36px, 5vw, 72px)" }}>
            How we got there
          </h2>
        </Reveal>
        <div style={{ display: "grid", gap: "clamp(56px, 8vw, 120px)" }}>
          {brief.steps.map((s, i) => (
            <Reveal key={s.title} className="brief-step">
              <div>
                <h3 style={{ fontSize: "clamp(24px, 2.4vw, 36px)", fontWeight: 600, letterSpacing: "-0.01em", lineHeight: 1.12, margin: 0 }}>{s.title}</h3>
                <p style={{ fontSize: 18, lineHeight: 1.6, color: "var(--muted)", margin: "12px 0 0", maxWidth: "32em" }}>{s.body}</p>
              </div>
              {/* the slide itself, at the size it was made for */}
              <img src={s.slide} alt={s.alt} width={1600} height={900} loading={i === 0 ? "eager" : "lazy"} decoding="async" />
            </Reveal>
          ))}
        </div>
        {brief.note && <p style={{ fontSize: 16, lineHeight: 1.55, color: "var(--faint)", margin: "clamp(48px, 6vw, 88px) 0 0", maxWidth: "36em" }}>{brief.note}</p>}
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: "clamp(32px, 4vw, 56px)" }}>
          <a href={brief.pdf} target="_blank" rel="noreferrer" className="pill-solid">
            Open the deck ↗
          </a>
          <a href={brief.pdf} download className="pill-outline">
            Download PDF, {brief.pdfSize} ↓
          </a>
        </div>
      </section>

      <section className="wrap" style={{ paddingBottom: "clamp(72px, 10vw, 130px)" }}>
        <h2 style={{ fontSize: 20, fontWeight: 600, margin: "0 0 10px" }}>The other briefs</h2>
        {briefs
          .filter((o) => o.slug !== brief.slug)
          .map((o) => (
            <Link key={o.slug} href={`/work/${o.slug}`} className="more-build">
              <span className="display">{o.company}</span>
              <span>{o.question}</span>
            </Link>
          ))}
      </section>
    </>
  );
}
