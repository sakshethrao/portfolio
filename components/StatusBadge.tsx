import type { ProjectStatus } from "@/lib/types";

const COLORS: Record<ProjectStatus, string> = {
  LIVE: "var(--status-live)",
  BUILDING: "var(--accent)",
  DEMO: "var(--muted)",
  EXPERIMENT: "var(--status-exp)",
  ARCHIVED: "var(--faint)",
};

const WORDS: Record<ProjectStatus, string> = { LIVE: "Live", BUILDING: "Still building", DEMO: "Demo", EXPERIMENT: "Experiment", ARCHIVED: "Closed" };

/** a dot and a word — not a pill */
export function StatusBadge({ status }: { status: ProjectStatus }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 8, fontWeight: 600, color: "var(--ink)", whiteSpace: "nowrap" }}>
      <span aria-hidden className={status === "BUILDING" ? "blink" : undefined} style={{ width: 8, height: 8, borderRadius: 99, background: COLORS[status] }} />
      {WORDS[status]}
    </span>
  );
}
