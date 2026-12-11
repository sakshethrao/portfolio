import { about, roles, education } from "@/content/experience";
import { site } from "@/content/site";
import { Reveal } from "./Reveal";

/** what came out of each job first, then the job */
export function Experience() {
  return (
    <section id="experience" data-section="experience" className="wrap" style={{ paddingBlock: "clamp(80px, 12vw, 170px) clamp(64px, 9vw, 120px)" }}>
      <Reveal>
        <h2 className="display" style={{ fontWeight: 500, fontSize: "clamp(34px, 5.4vw, 84px)", lineHeight: 1.02, margin: "0 0 clamp(28px, 4vw, 56px)", maxWidth: "17em" }}>
          {about.lead}
        </h2>
      </Reveal>

      {roles.map((r) => (
        <Reveal key={r.company} className="exp-role">
          <h3 className="display" style={{ fontWeight: 500, fontSize: "clamp(26px, 3.1vw, 46px)", lineHeight: 1.1, margin: 0, color: "var(--accent)" }}>
            {r.highlight}
          </h3>
          <div>
            <p style={{ fontSize: 18, fontWeight: 600, margin: "4px 0 0" }}>
              {r.company}, {r.title}
            </p>
            <p style={{ fontSize: 15, color: "var(--faint)", margin: "2px 0 12px" }}>
              {r.period}
              {r.location ? `, ${r.location}` : ""}
            </p>
            {r.summary && <p style={{ fontSize: 17, lineHeight: 1.55, color: "var(--muted)", margin: 0, maxWidth: "34em" }}>{r.summary}</p>}
          </div>
        </Reveal>
      ))}

      <Reveal className="exp-foot">
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {about.body.map((para) => (
            <p key={para} style={{ fontSize: "clamp(18px, 1.6vw, 22px)", lineHeight: 1.5, margin: 0, maxWidth: "32em" }}>{para}</p>
          ))}
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 12 }}>
            <a href={site.resume.file} target="_blank" rel="noreferrer" className="pill-solid">Open my resume ↗</a>
            <a href={site.resume.file} download className="pill-outline">Download PDF ↓</a>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          {education.map((e) => (
            <div key={e.school}>
              <p style={{ fontSize: 18, fontWeight: 600, margin: 0 }}>{e.school}</p>
              <p style={{ fontSize: 15, color: "var(--faint)", margin: "2px 0 6px" }}>{e.period}, {e.location}</p>
              <p style={{ fontSize: 16, lineHeight: 1.5, color: "var(--muted)", margin: 0 }}>{e.program}</p>
              {e.notes && <p style={{ fontSize: 15, lineHeight: 1.5, color: "var(--muted)", margin: "6px 0 0" }}>{e.notes.join(". ")}.</p>}
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
