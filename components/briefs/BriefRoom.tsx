import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import type { Brief } from "@/content/briefs";
import { Reveal } from "@/components/Reveal";
import { PepperfryIndex } from "./PepperfryIndex";
import { PerforaLevers } from "./PerforaLevers";
import { ChaChaQuiz } from "./ChaChaQuiz";

const TRY: Record<string, () => ReactNode> = {
  pepperfry: () => <PepperfryIndex />,
  perfora: () => <PerforaLevers />,
  "cha-cha": () => <ChaChaQuiz />,
};

/**
 * One brief in the deck's own colours: the question and our answer on one
 * side, something to try on the other. The homepage stacks three; each
 * /work page opens with its own (`detail`).
 */
export function BriefRoom({ brief, detail = false }: { brief: Brief; detail?: boolean }) {
  const Title = detail ? "h1" : "h3";
  const { ground, ink, accent } = brief.room;
  return (
    <section
      id={`brief-${brief.slug}`}
      className="brief"
      data-brief={brief.slug}
      style={{ "--paper": ground, "--ink": ink, "--brief-accent": accent, background: ground, color: ink } as CSSProperties}
    >
      <div className="wrap brief-cols">
        <div className="brief-copy">
          <Title className="display brief-q">{brief.question}</Title>
          <p className="brief-a">{brief.answer}</p>
          <p className="brief-meta">A one-day challenge set by {brief.company} at Masters&rsquo; Union. Done as a team.</p>
          <div className="brief-actions">
            {!detail && (
              <Link href={`/work/${brief.slug}`} className="pill-solid">
                How we got there →
              </Link>
            )}
            <a href={brief.pdf} target="_blank" rel="noreferrer" className={detail ? "pill-solid" : "pill-outline"}>
              The deck, {brief.pages} {brief.pages === 1 ? "slide" : "slides"} ↗
            </a>
          </div>
        </div>
        <Reveal delay={0.08} style={{ minWidth: 0 }}>
          <div className="brief-try">{TRY[brief.slug]()}</div>
          <p className="demo-hint">{brief.hint}</p>
        </Reveal>
      </div>
    </section>
  );
}
