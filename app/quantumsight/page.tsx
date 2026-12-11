import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { Reveal } from "@/components/Reveal";
import { DetectionViz } from "@/components/DetectionViz";
import { BUILDS } from "@/components/builds/demos";
import { CameraStage } from "@/components/quantumsight/CameraStage";
import { getProject } from "@/content/projects";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "QuantumSight",
  description:
    "QuantumSight adds AI to the CCTV cameras a building already has, so someone hears about a fire or a safety incident while it's happening.",
};

const STEPS = [
  { label: "Your cameras", note: "We plug into the CCTV system you already have." },
  { label: "The box on site", note: "It does the detecting, right next to the cameras." },
  { label: "A second look", note: "If something needs checking again, that happens in the cloud." },
  { label: "The alert", note: "Someone gets told when it matters, so nobody has to sit and watch 40 screens." },
];

const h2: React.CSSProperties = { fontWeight: 500, fontSize: "clamp(34px, 5vw, 78px)", margin: 0, maxWidth: "13em" };
const gap = "clamp(56px, 9vw, 140px)";

export default function QuantumSightPage() {
  const qs = getProject("quantumsight");
  const cs = qs?.caseStudy;

  return (
    <div data-section="builds">
      <PageIntro
        title="Your cameras could be doing a lot more"
        lead="Most buildings already have cameras everywhere. Someone still has to watch them, or go through the footage after something has happened."
        aside={<CameraStage />}
      />

      <section className="wrap" style={{ paddingBlock: gap }}>
        <Reveal>
          <h2 className="display" style={h2}>What happens when there&rsquo;s a fire</h2>
        </Reveal>
        <div className="spread-cols" style={{ marginTop: "clamp(28px, 4vw, 56px)", gridAutoFlow: "dense" }}>
          <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 26 }}>
            {STEPS.map((s) => (
              <li key={s.label}>
                <p style={{ fontSize: 20, fontWeight: 600, margin: 0 }}>{s.label}</p>
                <p style={{ fontSize: 17, lineHeight: 1.5, color: "var(--muted)", margin: "4px 0 0", maxWidth: "28em" }}>{s.note}</p>
              </li>
            ))}
          </ol>
          <div>
            <DetectionViz />
            <p className="demo-hint">{BUILDS.quantumsight.hint}</p>
          </div>
        </div>
      </section>

      <section className="wrap" style={{ paddingBottom: gap }}>
        <Reveal>
          <h2 className="display" style={h2}>This is the real dashboard, on a real camera</h2>
        </Reveal>
        <div className="qs-shots">
          <figure style={{ margin: 0 }}>
            <Image src="/quantumsight/analysis-crop.jpg" alt="One office camera with a person boxed and tagged, beside a list of detections that can be switched on: fire, helmet, mask, fall and others" width={926} height={403} sizes="(max-width: 900px) 100vw, 660px" />
            <figcaption>One camera up close, and what it&rsquo;s looking for.</figcaption>
          </figure>
          <figure style={{ margin: 0 }}>
            <Image src="/quantumsight/config-crop.jpg" alt="The settings screen, with a switch and a confidence slider for each kind of detection" width={1204} height={466} sizes="(max-width: 900px) 100vw, 660px" />
            <figcaption>Each site picks what to detect, and how sure it has to be.</figcaption>
          </figure>
        </div>
      </section>

      <section className="wrap" style={{ paddingBottom: gap }}>
        <Reveal>
          <h2 className="display" style={h2}>Where it is now</h2>
          <p style={{ fontSize: "clamp(18px, 1.7vw, 24px)", lineHeight: 1.45, color: "var(--muted)", margin: "20px 0 36px", maxWidth: "30em" }}>{cs?.outcome}</p>
          <ol aria-label="Progress" style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", maxWidth: 760 }}>
            {(cs?.stages ?? []).map((s) => (
              <li
                key={s.label}
                aria-current={s.state === "current" ? "step" : undefined}
                style={{
                  flex: 1,
                  paddingTop: 12,
                  fontSize: 16,
                  fontWeight: s.state === "current" ? 600 : 400,
                  borderTop: s.state === "todo" ? "2px dashed var(--line-strong)" : `2px solid ${s.state === "current" ? "var(--accent)" : "var(--ink)"}`,
                  color: s.state === "current" ? "var(--accent)" : s.state === "todo" ? "var(--faint)" : "var(--ink)",
                }}
              >
                {s.label}
              </li>
            ))}
          </ol>
          <p style={{ fontSize: 15, color: "var(--faint)", margin: "28px 0 0" }}>Made with {(qs?.tech ?? []).join(", ")}.</p>
        </Reveal>
      </section>

      <section className="wrap" style={{ paddingBottom: gap }}>
        <Reveal>
          <h2 className="display" style={{ ...h2, fontSize: "clamp(40px, 7vw, 108px)" }}>Think this could be useful?</h2>
          <p style={{ fontSize: "clamp(18px, 1.7vw, 24px)", lineHeight: 1.45, color: "var(--muted)", margin: "20px 0 30px", maxWidth: "28em" }}>
            If you look after a building that already has CCTV, I&rsquo;d like to talk to you about a pilot.
          </p>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <a href={`mailto:${site.email}?subject=QuantumSight pilot`} className="pill-solid">Email me about a pilot ↗</a>
            <Link href="/#builds" className="pill-outline">See my other builds →</Link>
          </div>
        </Reveal>
      </section>
      <style>{`
        .qs-shots { display: grid; grid-template-columns: 2298fr 2584fr; gap: 24px; align-items: start; margin-top: clamp(28px, 4vw, 56px); }
        .qs-shots img { width: 100%; height: auto; display: block; border-radius: 10px; }
        .qs-shots figcaption { font-size: 15px; color: var(--muted); margin-top: 12px; }
        @media (max-width: 900px) { .qs-shots { grid-template-columns: 1fr; } }
      `}</style>
    </div>
  );
}
