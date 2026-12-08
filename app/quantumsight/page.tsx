import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { Reveal } from "@/components/Reveal";
import { Magnetic } from "@/components/Magnetic";
import { CameraStage } from "@/components/quantumsight/CameraStage";
import { ShotViewer, type Shot } from "@/components/quantumsight/ShotViewer";
import { getProject } from "@/content/projects";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "QuantumSight",
  description:
    "QuantumSight adds AI to the CCTV cameras a building already has, so someone hears about a fire or a safety incident while it's happening.",
};

const PIPELINE = [
  { n: "01", label: "Existing CCTV", note: "We plug into the CCTV system you already have." },
  { n: "02", label: "QS AI Box", note: "A small box on site does the detecting, right next to the cameras." },
  { n: "03", label: "Cloud", note: "If something needs a second look, it gets checked again here." },
  { n: "04", label: "Alerts", note: "Someone gets told when it matters, so nobody has to sit and watch 40 screens." },
];

const SHOTS: Shot[] = [
  { key: "feed", label: "Live feed", src: "/quantumsight/feed-crop.jpg", w: 1202, h: 535, caption: "Every camera live, with detections drawn on top" },
  { key: "analysis", label: "Analysis", src: "/quantumsight/analysis-crop.jpg", w: 1202, h: 535, caption: "One camera up close, and what it's looking for" },
  { key: "config", label: "Config", src: "/quantumsight/config-crop.jpg", w: 1204, h: 466, caption: "What each site wants to detect, and how sure it has to be" },
];

export default function QuantumSightPage() {
  const qs = getProject("quantumsight");
  const cs = qs?.caseStudy;

  return (
    <>
      <PageIntro
        eyebrow="The Company"
        title={
          <>
            Your cameras could be doing <span className="serif-i" style={{ fontSize: "1.1em" }}>a lot more</span>.
          </>
        }
        lead="Most buildings already have cameras everywhere. Someone still has to watch them, or go through the footage after something has happened."
        aside={<CameraStage />}
      />

      {/* the problem */}
      <section className="wrap" style={{ padding: "clamp(24px, 4vw, 48px) var(--pad) clamp(56px, 9vw, 100px)" }}>
        <Reveal>
          <div className="grid-12" style={{ borderTop: "1px solid var(--line)", paddingTop: "clamp(28px, 4vw, 48px)", rowGap: 20 }}>
            <div className="eyebrow qs-label" style={{ gridColumn: "1 / span 12" }}>The problem</div>
            <div className="qs-body" style={{ gridColumn: "1 / span 12" }}>
              <p className="display" style={{ fontSize: "clamp(22px, 3vw, 40px)", fontWeight: 400, lineHeight: 1.1, margin: 0, maxWidth: 640 }}>
                Nobody can watch 40 screens at once.
              </p>
              <p style={{ fontSize: 16, lineHeight: 1.65, color: "var(--muted)", marginTop: 18, maxWidth: 520 }}>{cs?.approach}</p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* the real product */}
      <section data-nav="light" style={{ background: "var(--ink-2)", color: "#fff" }}>
        <div className="wrap" style={{ padding: "clamp(56px, 8vw, 100px) var(--pad)" }}>
          <Reveal>
            <div className="grid-12" style={{ rowGap: 16, marginBottom: 36, alignItems: "end" }}>
              <div style={{ gridColumn: "1 / span 12" }} className="qs-body">
                <div className="eyebrow" style={{ color: "rgba(255,255,255,0.5)", marginBottom: 14 }}>What it sees</div>
                <h2 className="display" style={{ fontWeight: 500, fontSize: "clamp(30px, 4.6vw, 68px)", margin: 0 }}>
                  This is the real dashboard, on real cameras.
                </h2>
              </div>
            </div>
          </Reveal>
          <Reveal>
            <ShotViewer shots={SHOTS} />
          </Reveal>
        </div>
      </section>

      {/* how it works */}
      <section className="wrap" style={{ padding: "clamp(56px, 8vw, 100px) var(--pad)" }}>
        <Reveal>
          <div className="eyebrow" style={{ marginBottom: 14 }}>How it works</div>
          <h2 className="display" style={{ fontWeight: 500, fontSize: "clamp(30px, 4.6vw, 68px)", margin: "0 0 36px" }}>
            Four steps, camera to alert.
          </h2>
          <div className="mono" style={{ display: "flex", flexWrap: "wrap", gap: "10px 18px", fontSize: "clamp(13px, 1.3vw, 17px)", letterSpacing: "0.02em", borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)", padding: "22px 0" }}>
            {PIPELINE.map((s, i) => (
              <span key={s.n} style={{ display: "inline-flex", alignItems: "center", gap: 18 }}>
                <span style={{ fontWeight: 500 }}>{s.label}</span>
                {i < PIPELINE.length - 1 && <span style={{ color: "var(--faint)" }}>→</span>}
              </span>
            ))}
          </div>
        </Reveal>
        <div>
          {PIPELINE.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.03}>
              <div className="timeline-row" style={{ padding: "18px 0", borderTop: i === 0 ? 0 : undefined }}>
                <div className="mono" style={{ fontSize: 11, letterSpacing: "0.08em", color: "var(--accent)" }}>{s.n}</div>
                <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 2fr)", gap: 20 }} className="resume-row">
                  <div style={{ fontWeight: 600, fontSize: 16 }}>{s.label}</div>
                  <p style={{ fontSize: 14.5, lineHeight: 1.6, color: "var(--muted)", margin: 0 }}>{s.note}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* where it is now */}
      <section className="wrap" style={{ padding: "0 var(--pad) clamp(56px, 8vw, 100px)" }}>
        <Reveal>
          <div style={{ borderTop: "1px solid var(--line)", paddingTop: "clamp(28px, 5vw, 48px)" }}>
            <div className="eyebrow" style={{ marginBottom: 18 }}>Where it is now</div>
            <div style={{ display: "flex", maxWidth: 640, marginBottom: 22 }}>
              {(cs?.stages ?? []).map((s) => (
                <div
                  key={s.label}
                  className="mono"
                  style={{
                    flex: 1,
                    paddingTop: 10,
                    fontSize: 10.5,
                    letterSpacing: "0.08em",
                    borderTop:
                      s.state === "todo" ? "1px dashed rgba(18,18,18,0.25)" : `2px solid ${s.state === "current" ? "var(--accent)" : "rgba(18,18,18,0.8)"}`,
                    color: s.state === "current" ? "var(--accent)" : s.state === "todo" ? "rgba(18,18,18,0.35)" : "rgba(18,18,18,0.8)",
                  }}
                >
                  {s.label.toUpperCase()}
                </div>
              ))}
            </div>
            <p style={{ fontSize: 16, lineHeight: 1.65, color: "var(--muted)", margin: 0, maxWidth: 520 }}>{cs?.outcome}</p>
            <p className="mono" style={{ fontSize: 11, letterSpacing: "0.06em", color: "var(--faint)", marginTop: 20 }}>
              BUILT WITH {(qs?.tech ?? []).join(" · ").toUpperCase()}
            </p>
          </div>
        </Reveal>
      </section>

      {/* CTA — a full-bleed ink band */}
      <section data-nav="light" style={{ background: "var(--ink)", color: "#fff" }}>
        <div className="wrap" style={{ padding: "clamp(56px, 9vw, 120px) var(--pad)" }}>
          <Reveal>
            <h2 className="display" style={{ fontWeight: 500, fontSize: "clamp(34px, 6vw, 92px)", margin: 0, maxWidth: 900 }}>
              Think this could be <span className="serif-i" style={{ fontSize: "1.08em" }}>useful</span>?
            </h2>
            <p style={{ fontSize: 16, lineHeight: 1.6, color: "rgba(255,255,255,0.65)", margin: "18px 0 30px", maxWidth: 400 }}>If you look after a building that already has CCTV, I&rsquo;d like to talk to you about a pilot.</p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Magnetic>
                <a href={`mailto:${site.email}?subject=QuantumSight pilot`} className="pill-solid" style={{ background: "#fff", color: "var(--ink)", borderColor: "#fff" }}>
                  {site.email} ↗
                </a>
              </Magnetic>
              <Link href="/#builds" className="pill-outline" style={{ borderColor: "rgba(255,255,255,0.35)", color: "#fff" }}>
                See other builds →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
      <style>{`
        @media (min-width: 900px) {
          .qs-label { grid-column: 1 / span 3 !important; }
          .qs-body { grid-column: 4 / span 9 !important; }
        }
      `}</style>
    </>
  );
}
