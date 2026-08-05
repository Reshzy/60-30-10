"use client";

import { useEffect, useState } from "react";

const TICK_COUNT = 48;
const EDGE_PAD = 0.06; // keep marker within rail (6%–94%)

function scrollProgress() {
  const doc = document.documentElement;
  const max = doc.scrollHeight - window.innerHeight;
  if (max <= 0) return 0;
  return Math.min(1, Math.max(0, window.scrollY / max));
}

function markerTop(progress: number) {
  return `${(EDGE_PAD + progress * (1 - EDGE_PAD * 2)) * 100}%`;
}

export function ScrollRulers() {
  const [progress, setProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onMq = () => setReducedMotion(mq.matches);
    mq.addEventListener("change", onMq);

    let frame = 0;
    const update = () => {
      frame = 0;
      setProgress(scrollProgress());
    };
    const onScrollOrResize = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize);

    return () => {
      mq.removeEventListener("change", onMq);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const top = markerTop(progress);
  const transition = reducedMotion ? undefined : "top 80ms linear";

  return (
    <div className="v1-scroll-rulers pointer-events-none" aria-hidden>
      <div className="v1-side-rail v1-side-rail-left">
        <div className="v1-side-ticks">
          {Array.from({ length: TICK_COUNT }, (_, i) => (
            <span key={i} />
          ))}
        </div>
        <span className="v1-scroll-marker v1-scroll-marker-left" style={{ top, transition }} />
      </div>
      <div className="v1-side-rail v1-side-rail-right">
        <div className="v1-side-ticks">
          {Array.from({ length: TICK_COUNT }, (_, i) => (
            <span key={i} />
          ))}
        </div>
        <span className="v1-scroll-marker v1-scroll-marker-right" style={{ top, transition }} />
      </div>
    </div>
  );
}
