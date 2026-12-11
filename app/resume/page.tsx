import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { site } from "@/content/site";
import { about, roles, earlier, education, certifications } from "@/content/experience";

export const metadata: Metadata = {
  title: "Resume",
  description: "Saksheth Rao's CV on one page. Read it here or download the PDF.",
};

export default function ResumePage() {
  const file = site.resume.file;

  return (
    <div data-section="resume">
      <PageIntro title="The short version" lead="It's all on one page if you want to print it or pass it on." />

      <section className="wrap" style={{ paddingBottom: "clamp(72px, 12vw, 130px)" }}>
        <div style={{ display: "flex", gap: "12px 24px", flexWrap: "wrap", alignItems: "center", marginBottom: "clamp(40px, 6vw, 80px)" }}>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <a href={file} target="_blank" rel="noreferrer" className="pill-solid">Open PDF ↗</a>
            <a href={file} download className="pill-outline">Download PDF ↓</a>
          </div>
          <p style={{ fontSize: 15, color: "var(--faint)", margin: 0 }}>Updated {site.resume.updated}</p>
        </div>

        <Section title="Experience">
          {roles.map((r) => (
            <Row key={r.company} when={r.period} where={r.location} title={`${r.company}, ${r.title}`} body={r.points ? r.summary : `${r.highlight} ${r.summary}`} points={r.points} />
          ))}
        </Section>
        <Section title="Education">
          {education.map((e) => (
            <Row key={e.school} when={e.period} where={e.location} title={e.school} body={e.program} points={e.notes} />
          ))}
        </Section>
        <Section title="Before that">
          {earlier.map((r) => (
            <Row key={r.company} when={r.period} where={r.location} title={`${r.company}, ${r.title}`} body={r.summary} />
          ))}
        </Section>
        <Section title="Certifications">
          {certifications.map((c) => (
            <Row key={c.name} when={c.year} title={c.name} body={c.issuer} />
          ))}
        </Section>
        <Section title="Tools I use">
          <p style={{ fontSize: 18, lineHeight: 1.6, color: "var(--muted)", margin: 0, maxWidth: "40em" }}>{about.toolkit.join(", ")}.</p>
        </Section>
      </section>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: "clamp(44px, 6vw, 88px)" }}>
      <h2 className="display" style={{ fontWeight: 500, fontSize: "clamp(28px, 3.4vw, 50px)", margin: "0 0 14px" }}>{title}</h2>
      {children}
    </div>
  );
}

function Row({ when, where, title, body, points }: { when: string; where?: string; title: string; body?: string; points?: string[] }) {
  return (
    <div className="timeline-row">
      <p style={{ fontSize: 15, lineHeight: 1.5, color: "var(--faint)", margin: "3px 0 0" }}>
        {when}
        {where && <><br />{where}</>}
      </p>
      <div>
        <h3 style={{ fontWeight: 600, fontSize: 19, margin: 0 }}>{title}</h3>
        {body && <p style={{ fontSize: 17, lineHeight: 1.6, color: "var(--muted)", margin: "6px 0 0", maxWidth: "38em" }}>{body}</p>}
        {points && (
          <ul style={{ margin: "10px 0 0", paddingLeft: 20, listStyle: "disc", fontSize: 16, lineHeight: 1.65, color: "var(--muted)", maxWidth: "40em" }}>
            {points.map((p) => <li key={p}>{p}</li>)}
          </ul>
        )}
      </div>
    </div>
  );
}
