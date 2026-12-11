import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/Reveal";
import { Spread } from "@/components/builds/Spread";
import { SpreadLedger } from "@/components/builds/SpreadLedger";
import { projects, getProject, publicProjects } from "@/content/projects";

export function generateStaticParams() {
  return projects.filter((p) => !p.private && p.slug !== "quantumsight").map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return { title: p.title, description: p.tagline };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p || p.private) notFound();
  if (p.slug === "quantumsight") notFound(); // has its own page

  const cs = p.caseStudy;
  const Top = p.layout === "compact" ? SpreadLedger : Spread;

  return (
    <>
      <div className="wrap" style={{ paddingBlock: "clamp(28px, 5vh, 56px) 8px" }}>
        <Link href="/#builds" className="link-underline" style={{ fontSize: 15, color: "var(--muted)" }}>← All builds</Link>
      </div>

      {/* the same build as on the homepage — you've zoomed in, not moved */}
      <Top project={p} detail />

      <section className="wrap" style={{ paddingBlock: "clamp(48px, 7vw, 110px)", display: "grid", gap: "clamp(28px, 4vw, 56px)" }}>
        {cs?.problem && <Block label="Why" body={cs.problem} />}
        {cs?.approach && <Block label="What I built" body={cs.approach} />}
        {cs?.outcome && <Block label="Where it stands" body={cs.outcome} />}
        {cs?.notes?.map((n) => <Block key={n} label="Also" body={n} />)}
      </section>

      {p.story && (
        <section id="story" className="wrap" style={{ paddingBottom: "clamp(48px, 7vw, 110px)" }}>
          <Reveal>
            <h2 className="display" style={{ fontWeight: 500, fontSize: "clamp(34px, 5vw, 78px)", margin: "0 0 clamp(28px, 4vw, 56px)" }}>How it got built</h2>
          </Reveal>
          <div style={{ display: "grid", gap: "clamp(32px, 4vw, 60px)" }}>
            {p.story.map((s) => (
              <Reveal key={s.title} className="timeline-row" style={{ padding: 0 }}>
                <p style={{ fontSize: 16, color: "var(--faint)", margin: "6px 0 0" }}>{s.when}</p>
                <div>
                  <h3 style={{ fontSize: "clamp(22px, 2.2vw, 32px)", fontWeight: 600, letterSpacing: "-0.01em", lineHeight: 1.15, margin: 0 }}>{s.title}</h3>
                  <p style={{ fontSize: 18, lineHeight: 1.6, color: "var(--muted)", margin: "10px 0 0", maxWidth: "36em" }}>{s.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      <section className="wrap" style={{ paddingBottom: "clamp(72px, 10vw, 130px)" }}>
        <h2 style={{ fontSize: 20, fontWeight: 600, margin: "0 0 10px" }}>Other things I&rsquo;ve built</h2>
        {publicProjects
          .filter((o) => o.slug !== p.slug)
          .map((o) => (
            <Link key={o.slug} href={o.slug === "quantumsight" ? "/quantumsight" : `/work/${o.slug}`} className="more-build">
              <span className="display">{o.title}</span>
              <span>{o.tagline}</span>
            </Link>
          ))}
        <style>{`
          .more-build { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: 4px 40px; align-items: baseline; padding: 14px 0; }
          .more-build .display { font-weight: 500; font-size: clamp(24px, 2.8vw, 40px); transition: color .2s var(--ease); }
          .more-build span + span { font-size: 16px; color: var(--muted); }
          .more-build:hover .display { color: var(--accent); }
          @media (max-width: 700px) { .more-build { grid-template-columns: 1fr; } }
        `}</style>
      </section>
    </>
  );
}

function Block({ label, body }: { label: string; body: string }) {
  return (
    <Reveal className="timeline-row" style={{ padding: 0 }}>
      <h2 style={{ fontSize: 16, fontWeight: 600, color: "var(--faint)", margin: "6px 0 0" }}>{label}</h2>
      <p style={{ fontSize: "clamp(19px, 1.8vw, 26px)", lineHeight: 1.45, margin: 0, maxWidth: "32em" }}>{body}</p>
    </Reveal>
  );
}
