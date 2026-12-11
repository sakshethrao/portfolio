import type { Project } from "@/lib/types";
import { Reveal } from "@/components/Reveal";
import { BUILDS } from "./demos";
import { ProjectStage } from "./ProjectStage";

/**
 * One build in its own room: the words, then the app running. Stacked on
 * phones, and the top of each /work page (`detail`).
 */
export function Spread({ project, detail = false }: { project: Project; detail?: boolean }) {
  const build = BUILDS[project.slug];
  return (
    <section
      id={`build-${project.slug}`}
      className={`spread${build && !build.dark ? " lit" : ""}`}
      data-build={project.slug}
      data-wide={project.layout === "browser" || undefined}
      style={{ background: build?.room, paddingTop: detail ? "clamp(24px, 4vh, 48px)" : undefined }}
    >
      <div className="wrap spread-cols">
        <ProjectStage project={project} detail={detail} />
        {build && (
          <Reveal delay={0.08} style={{ minWidth: 0 }}>
            <div className="demo">{build.demo(project, true)}</div>
            <p className="demo-hint">{build.hint}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
