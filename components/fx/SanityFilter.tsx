"use client";
import { useEffect, useState } from "react";
import { useGame } from "@/lib/game/store";
import { burnout } from "@/lib/game/stats";

export function SanityFilter() {
  const stats = useGame((s) => s.stats);
  const bo = burnout(stats);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mql.matches);
    const onChange = () => setReducedMotion(mql.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  if (bo < 55 || reducedMotion) return null;
  const intensity = Math.min(1, (bo - 55) / 45);
  const scale = (1 + intensity * 3).toFixed(2); // displacement scale 1..4
  const blur = (intensity * 1.4).toFixed(2);
  const opacity = 0.3 + intensity * 0.7;

  return (
    <>
      <svg className="absolute -left-10 top-0 h-0 w-0" aria-hidden>
        <defs>
          <filter id="cc-sanity" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency={(0.012 + intensity * 0.045).toFixed(3)}
              numOctaves="2"
              seed="42"
            >
              <animate
                attributeName="baseFrequency"
                values={`0.012;${(0.04 + intensity * 0.05).toFixed(3)};0.012`}
                dur="6s"
                repeatCount="indefinite"
              />
            </feTurbulence>
            <feDisplacementMap in="SourceGraphic" scale={scale} />
          </filter>
        </defs>
      </svg>

      {/* red vignette */}
      <div
        className="pointer-events-none fixed inset-0 z-[60]"
        style={{
          background: `radial-gradient(circle at 50% 50%, transparent 50%, hsl(0 80% 30% / ${(opacity * 0.18).toFixed(2)}) 100%)`,
          opacity,
          mixBlendMode: "screen",
        }}
      />
      {/* subtle blur layer */}
      <div
        className="pointer-events-none fixed inset-0 z-[59]"
        style={{
          backdropFilter: `blur(${blur}px)`,
        }}
      />
    </>
  );
}
