import { briefs } from "@/content/briefs";
import { Reveal } from "@/components/Reveal";
import { BriefRoom } from "./BriefRoom";

/** strategy work, after the builds: three one-day briefs, each in its deck's colours */
export function Briefs() {
  return (
    <section id="briefs" data-section="builds">
      <div className="wrap" style={{ paddingTop: "clamp(80px, 12vw, 170px)", paddingBottom: "clamp(36px, 5vw, 72px)" }}>
        <Reveal>
          <h2 className="display" style={{ fontWeight: 500, fontSize: "clamp(48px, 9vw, 136px)", margin: 0 }}>
            One day, one brief
          </h2>
          <p style={{ fontSize: "clamp(18px, 1.7vw, 24px)", lineHeight: 1.4, color: "var(--muted)", margin: "22px 0 0", maxWidth: "32em" }}>
            Three companies each set a problem at Masters&rsquo; Union. Each time, my team had one day to answer it.
          </p>
        </Reveal>
      </div>
      {briefs.map((b) => (
        <BriefRoom key={b.slug} brief={b} />
      ))}
    </section>
  );
}
