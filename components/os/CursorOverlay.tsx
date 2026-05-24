"use client";
import { useEffect, useRef } from "react";
import { useGame } from "@/lib/game/store";

export function CursorOverlay() {
  const enabled = useGame((s) => s.pawCursor);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enabled) {
      document.body.style.cursor = "";
      return;
    }
    document.body.style.cursor = "none";
    let raf = 0;
    let x = 0, y = 0, tx = 0, ty = 0;
    function onMove(e: MouseEvent) {
      tx = e.clientX;
      ty = e.clientY;
    }
    function loop() {
      x += (tx - x) * 0.45;
      y += (ty - y) * 0.45;
      if (ref.current) ref.current.style.transform = `translate(${x - 12}px, ${y - 12}px)`;
      raf = requestAnimationFrame(loop);
    }
    window.addEventListener("mousemove", onMove);
    loop();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      document.body.style.cursor = "";
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <div
      ref={ref}
      className="pointer-events-none fixed top-0 left-0 z-[9999] text-xl select-none"
      style={{ willChange: "transform" }}
    >
      🐾
    </div>
  );
}
