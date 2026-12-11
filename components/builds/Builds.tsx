import { publicProjects } from "@/content/projects";
import { Reveal } from "@/components/Reveal";
import { BUILDS } from "./demos";
import { BuildsSwitch } from "./BuildsSwitch";
import { Spread } from "./Spread";
import { SpreadLedger } from "./SpreadLedger";

/** every build in projects.ts order: the ones you can use, then the rest */
export function Builds() {
  const staged = publicProjects.filter((p) => BUILDS[p.slug]);
  const rest = publicProjects.filter((p) => !BUILDS[p.slug]);
  return (
    <section id="builds" data-section="builds" style={{ position: "relative" }}>
      <div className="wrap" style={{ paddingTop: "clamp(64px, 10vw, 150px)", paddingBottom: "clamp(36px, 5vw, 72px)" }}>
        <Reveal>
          <h2 className="display" style={{ fontWeight: 500, fontSize: "clamp(48px, 9vw, 136px)", margin: 0 }}>
            Things I&rsquo;ve built
          </h2>
          <p style={{ fontSize: "clamp(18px, 1.7vw, 24px)", lineHeight: 1.4, color: "var(--muted)", margin: "22px 0 0", maxWidth: "32em" }}>
            Most of these work right here on the page, so click around. A few started as a random idea.
          </p>
        </Reveal>
      </div>

      <BuildsSwitch projects={staged} stacked={staged.map((p) => <Spread key={p.slug} project={p} />)} />
      {rest.map((p) => (
        <SpreadLedger key={p.slug} project={p} />
      ))}
    </section>
  );
}
