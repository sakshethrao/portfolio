import Link from "next/link";
import Image from "next/image";
import { photos, galleryIntro } from "@/content/gallery";
import { Reveal } from "./Reveal";
import { PauseOffscreen } from "./PauseOffscreen";

const H = 380;

/** a slow drift of photos, edge to edge — the door into the gallery */
export function Journal() {
  const list = photos.slice(0, 6);
  const strip = [...list, ...list]; // doubled for a seamless loop

  return (
    <section id="journal" data-section="travel" style={{ paddingBlock: "clamp(40px, 6vw, 90px) clamp(64px, 9vw, 130px)", overflow: "hidden" }}>
      <Reveal className="wrap journal-head">
        <h2 className="display" style={{ fontWeight: 500, fontSize: "clamp(40px, 6vw, 92px)", margin: 0 }}>Photos</h2>
        <div>
          <p style={{ fontSize: 17, lineHeight: 1.5, color: "var(--muted)", margin: "0 0 16px", maxWidth: "28em" }}>{galleryIntro}</p>
          <Link href="/gallery" className="pill-outline">See all {photos.length} →</Link>
        </div>
      </Reveal>

      <PauseOffscreen className="journal-drift" style={{ display: "flex", gap: 14, width: "max-content", animation: "journal-drift 70s linear infinite" }}>
        {strip.map((p, i) => (
          <div key={i} aria-hidden={i >= list.length} style={{ position: "relative", flex: "none", width: Math.round((H * (p.width ?? 4)) / (p.height ?? 3)), height: H, background: "var(--paper-3)" }}>
            <Image
              src={p.src}
              alt={i < list.length ? p.alt : ""}
              fill
              sizes="560px"
              style={{ objectFit: "cover" }}
              /* the strip drifts sideways under its own animation, so a
                 lazy frame can arrive as an empty box mid-glide; the six
                 originals load up front and the clones hit cache */
              loading={i < list.length ? "eager" : "lazy"}
              // …but behind everything the first screen needs
              fetchPriority="low"
            />
          </div>
        ))}
      </PauseOffscreen>

      <style>{`
        @keyframes journal-drift { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .journal-drift:hover { animation-play-state: paused; }
        .journal-head { display: flex; justify-content: space-between; align-items: end; gap: 24px 60px; flex-wrap: wrap; margin-bottom: clamp(28px, 4vw, 56px); }
        @media (prefers-reduced-motion: reduce) { .journal-drift { animation: none !important; } }
      `}</style>
    </section>
  );
}
