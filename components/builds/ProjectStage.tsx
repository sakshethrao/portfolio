import Link from "next/link";
import type { CSSProperties } from "react";
import type { Project } from "@/lib/types";
import { StatusBadge } from "@/components/StatusBadge";

const row = (i: number) => ({ "--i": i }) as CSSProperties;

/**
 * The words for a build: name, one line on it, where it stands, links. Used by
 * the pinned stage, the stacked spreads and the top of each /work page, so a
 * build reads the same everywhere. `--i` staggers the lines on the stage.
 */
export function ProjectStage({ project, detail = false }: { project: Project; detail?: boolean }) {
  const Title = detail ? "h1" : "h3";
  const inside = project.slug === "quantumsight";
  return (
    <div className="stage-copy">
      <Title className="display stage-title stage-row" style={row(0)}>
        {project.title}
      </Title>
      <p className="stage-tagline stage-row" style={row(1)}>
        {project.tagline}
      </p>
      <div className="stage-meta stage-row" style={row(2)}>
        <StatusBadge status={project.status} />
        <span>{project.category}</span>
        <span>{project.period}</span>
      </div>
      {detail && project.layout !== "compact" && <div className="stage-meta">Made with {project.tech.join(", ")}</div>}
      <div className="stage-actions stage-row" style={row(3)}>
        {project.liveUrl && (
          <a href={project.liveUrl} target="_blank" rel="noreferrer" className="pill-solid">
            Open it ↗
          </a>
        )}
        {!detail && (
          <Link href={inside ? "/quantumsight" : `/work/${project.slug}`} className={project.liveUrl ? "pill-outline" : "pill-solid"}>
            {inside ? "Go inside →" : project.story ? "The build story →" : "More about it →"}
          </Link>
        )}
        {project.githubUrl && (
          <a href={project.githubUrl} target="_blank" rel="noreferrer" className="pill-outline">
            Code ↗
          </a>
        )}
      </div>
    </div>
  );
}
