import type { Project } from "@/lib/types";
import { ProjectStage } from "./ProjectStage";

/** a build with nothing left to click: the words, and what it added up to */
export function SpreadLedger({ project, detail = false }: { project: Project; detail?: boolean }) {
  return (
    <section id={`build-${project.slug}`} className="spread" data-build={project.slug} style={{ paddingTop: detail ? "clamp(24px, 4vh, 48px)" : undefined }}>
      <div className="wrap spread-cols" style={{ alignItems: "end" }}>
        <ProjectStage project={project} detail={detail} />
        {project.figures && (
          <p className="display" style={{ fontWeight: 400, fontSize: "clamp(30px, 4.4vw, 68px)", lineHeight: 1.06, margin: 0, textWrap: "balance" }}>
            {project.figures.map((f) => `${f.value} ${f.label}`.replaceAll(" ", "\u00a0")).join(", ")}.
          </p>
        )}
      </div>
    </section>
  );
}
