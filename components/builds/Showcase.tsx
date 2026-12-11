"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Project } from "@/lib/types";
import { scroll, scrollTo, subscribeScroll } from "@/lib/scroll";
import { BUILDS } from "./demos";
import { ProjectStage } from "./ProjectStage";

/** viewport-heights of scrolling each build gets while the stage is pinned */
const SEG = 0.9;

/**
 * The builds as one pinned stage. The page holds still while you scroll
 * through the projects; each app takes the whole room in its own colour and
 * stays fully usable. Wide screens only; on a phone the same builds run as a
 * stacked column (see BuildsSwitch).
 */
export function Showcase({ projects }: { projects: Project[] }) {
  const wrap = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  const n = projects.length;
  const room = BUILDS[projects[active].slug];

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    let top = 0;
    let travel = 1;
    const measure = () => {
      top = el.getBoundingClientRect().top + window.scrollY;
      travel = Math.max(1, el.offsetHeight - window.innerHeight);
    };
    const update = () => {
      const f = Math.min(0.9999, Math.max(0, (scroll.y - top) / travel)) * n;
      const i = Math.floor(f);
      setActive((a) => (a === i ? a : i));
      rail.current?.style.setProperty("--seg", (f - i).toFixed(3));
    };
    const both = () => {
      measure();
      update();
    };
    both();
    const unsub = subscribeScroll(update);
    const ro = new ResizeObserver(both);
    ro.observe(document.body);
    window.addEventListener("resize", both);
    return () => {
      unsub();
      ro.disconnect();
      window.removeEventListener("resize", both);
    };
  }, [n]);

  const go = (slug: string) => {
    const t = document.getElementById(`build-${slug}`);
    if (t) scrollTo(t);
  };

  return (
    <div ref={wrap} className="show" style={{ height: `calc(${n * SEG * 100}vh + 100vh)` }}>
      {/* where each build begins, so links and the desk can jump straight to one */}
      {projects.map((p, i) => (
        <span key={p.slug} id={`build-${p.slug}`} data-build={p.slug} aria-hidden style={{ position: "absolute", top: `calc(${i * SEG * 100}vh + 8px)`, left: 0, width: 1, height: 1 }} />
      ))}

      <div className={`show-stage${room.dark ? "" : " lit"}`} style={{ background: room.room }}>
        <ol ref={rail} className="wrap show-rail" aria-label="Builds">
          {projects.map((p, i) => (
            <li key={p.slug}>
              <button type="button" onClick={() => go(p.slug)} data-active={i === active || undefined} data-done={i < active || undefined} aria-current={i === active ? "true" : undefined}>
                <span className="show-rail-tick" aria-hidden />
                {p.title}
              </button>
            </li>
          ))}
        </ol>

        <div className="show-layers">
          {projects.map((p, i) => {
            const on = i === active;
            const b = BUILDS[p.slug];
            return (
              <div key={p.slug} className={`wrap show-layer${on ? "" : " anim-paused"}`} data-active={on || undefined} data-wide={b.wide || undefined} inert={!on}>
                <ProjectStage project={p} />
                <div className="show-screen">
                  <Fit width={b.width} hint={b.hint}>{b.demo(p, on)}</Fit>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/**
 * Lays its child out at a fixed design width, then scales the whole thing to
 * fill the stage in both directions. The app keeps its real proportions and
 * every click still lands where it should. The hint sits right under it.
 */
const HINT = 52; // room kept under the app for its hint
function Fit({ width, hint, children }: { width: number; hint: string; children: ReactNode }) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [{ s, h }, setFit] = useState({ s: 1, h: 0 });
  useEffect(() => {
    const o = outer.current;
    const i = inner.current;
    if (!o || !i) return;
    const fit = () => {
      const h = i.offsetHeight;
      if (!h || !o.clientWidth) return;
      const s = Math.min(1.35, o.clientWidth / width, (o.clientHeight - HINT) / h);
      setFit({ s, h: h * s });
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(o);
    ro.observe(i);
    return () => ro.disconnect();
  }, [width]);
  const mid = `calc(50% - ${HINT / 2}px)`;
  return (
    <div ref={outer} className="show-fit">
      <div ref={inner} className="demo" style={{ position: "absolute", left: "50%", top: mid, width, transform: `translate(-50%, -50%) scale(${s})`, transition: "transform 0.35s var(--ease)" }}>
        {children}
      </div>
      <p className="demo-hint" style={{ position: "absolute", left: "50%", top: `calc(${mid} + ${h / 2}px)`, width: Math.max(440, width * s), maxWidth: "100%", transform: "translateX(-50%)", transition: "top 0.35s var(--ease)" }}>
        {hint}
      </p>
    </div>
  );
}
