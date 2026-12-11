export type ProjectStatus = "LIVE" | "BUILDING" | "DEMO" | "EXPERIMENT" | "ARCHIVED";

/** "browser" apps need the full width; "compact" has nothing to click. The demos themselves are in components/builds/demos.tsx. */
export type ProjectLayout = "feature" | "device" | "browser" | "compact";

export interface Project {
  slug: string;
  title: string;
  /** one line, sentence case, no period unless it's really a sentence */
  tagline: string;
  status: ProjectStatus;
  /** e.g. "AI · Computer Vision", "Consumer app" */
  category: string;
  /** display string, e.g. "2025 — now" or "2024" */
  period: string;
  layout: ProjectLayout;
  /** true = surfaces in the featured area / gets more visual weight */
  featured?: boolean;
  tech: string[];
  liveUrl?: string;
  githubUrl?: string;
  /** path under /public, 16:10-ish looks best in the grid */
  image?: string;
  /** screenshots shown in the device frame (layout: "device") */
  screens?: string[];
  /** headline numbers, set at display size (layout: "compact" ledger) */
  figures?: { value: string; label: string }[];
  /** longer-form write-up shown on the detail page / expandable panel */
  caseStudy?: {
    problem?: string;
    approach?: string;
    outcome?: string;
    /** pipeline / stage labels, rendered as a progress track */
    stages?: { label: string; state: "done" | "current" | "todo" }[];
    /** freeform notes, one per paragraph */
    notes?: string[];
  };
  /** how it actually got built, in order. Only what the history can back up. */
  story?: { when: string; title: string; body: string }[];
  /** hide from the public site without deleting the entry */
  private?: boolean;
}

export interface Photo {
  src: string;
  /** what is in the picture, for people who can't see it */
  alt: string;
  /** optional caption */
  place?: string;
  /** e.g. "Kyoto, Japan" */
  location?: string;
  date?: string;
  /** grid weight: 1 = normal, 2 = wide/tall feature */
  span?: 1 | 2;
  width?: number;
  height?: number;
}

export interface Role {
  company: string;
  title: string;
  period: string;
  location?: string;
  /** the one result to lead with on the homepage */
  highlight?: string;
  summary?: string;
  points?: string[];
}
