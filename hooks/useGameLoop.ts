"use client";
import { useEffect, useRef } from "react";
import { useGame } from "@/lib/game/store";

export function useGameLoop(intervalMs = 1000) {
  const tick = useGame((s) => s.tick);
  const started = useGame((s) => s.started);
  const gameOver = useGame((s) => s.gameOver);
  const pendingEvent = useGame((s) => s.pendingEvent);
  const ref = useRef<number | null>(null);

  useEffect(() => {
    if (!started || gameOver) return;
    let cancelled = false;

    function loop() {
      if (cancelled) return;
      if (document.visibilityState === "visible" && !pendingEvent) tick();
      ref.current = window.setTimeout(loop, intervalMs);
    }
    loop();

    return () => {
      cancelled = true;
      if (ref.current) window.clearTimeout(ref.current);
    };
  }, [tick, started, gameOver, pendingEvent, intervalMs]);
}
