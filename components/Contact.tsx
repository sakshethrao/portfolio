import { site } from "@/content/site";
import { Reveal } from "./Reveal";

/** the last thing on the page: back at the desk, with the lamp on */
export function Contact() {
  return (
    <section id="contact" data-section="contact" style={{ paddingTop: "clamp(90px, 13vw, 190px)", overflow: "hidden" }}>
      <Reveal className="wrap" style={{ position: "relative", zIndex: 1 }}>
        <h2 className="display" style={{ fontWeight: 500, fontSize: "clamp(44px, 8.4vw, 132px)", margin: 0, maxWidth: "9em" }}>
          Have something in mind?
        </h2>
        <p style={{ fontSize: "clamp(18px, 1.7vw, 24px)", lineHeight: 1.45, color: "var(--muted)", margin: "24px 0 0", maxWidth: "30em" }}>
          Could be a product idea, a QuantumSight pilot or a role you&rsquo;re hiring for. If you just want to talk cricket, that works too.
        </p>
        <div style={{ display: "flex", gap: "16px 28px", flexWrap: "wrap", alignItems: "center", marginTop: "clamp(24px, 3vw, 40px)" }}>
          <a href={`mailto:${site.email}`} className="close-mail">{site.email}</a>
          <a href={site.socials.linkedin} target="_blank" rel="noreferrer" className="pill-outline">LinkedIn ↗</a>
        </div>
      </Reveal>
      <div className="close-desk" aria-hidden />
      <style>{`
        .close-mail { font-size: clamp(22px, 3.2vw, 46px); font-weight: 500; letter-spacing: -0.015em; color: var(--accent); text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 0.18em; transition: color .2s var(--ease); }
        .close-mail:hover { color: var(--ink); }
      `}</style>
    </section>
  );
}
