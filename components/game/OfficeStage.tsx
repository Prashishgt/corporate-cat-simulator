"use client";
import { motion, useAnimationControls } from "framer-motion";
import { useEffect, useRef } from "react";
import { useGame } from "@/lib/game/store";
import { CatAvatar } from "./CatAvatar";

export function OfficeStage() {
  const shakeUntil = useGame((s) => s.shakeUntil);
  const controls = useAnimationControls();
  const lastShakeRef = useRef(0);

  useEffect(() => {
    if (shakeUntil > Date.now() && shakeUntil !== lastShakeRef.current) {
      lastShakeRef.current = shakeUntil;
      controls.start({
        x: [0, -8, 8, -6, 6, -3, 3, 0],
        y: [0, 4, -3, 2, -1, 0],
        rotate: [0, -1, 1, -0.5, 0.5, 0],
        transition: { duration: 0.45 },
      });
    }
  }, [shakeUntil, controls]);

  return (
    <motion.div
      animate={controls}
      className="relative h-[360px] overflow-hidden rounded-2xl border border-white/5 bg-gradient-to-b from-[#10131f] to-[#0a0c14] grid-bg"
    >
      {/* window with sky + cloud */}
      <div className="absolute right-6 top-6 h-28 w-44 overflow-hidden rounded-lg border border-white/10 bg-gradient-to-b from-[#1a2540] to-[#0f1830] shadow-inset">
        <div className="absolute inset-0 scanlines opacity-30" />
        <motion.div
          initial={{ x: -60 }}
          animate={{ x: 200 }}
          transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
          className="absolute top-4 text-2xl select-none"
        >
          ☁️
        </motion.div>
        <motion.div
          initial={{ x: -120 }}
          animate={{ x: 260 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear", delay: 6 }}
          className="absolute top-10 text-xl select-none opacity-70"
        >
          🐦
        </motion.div>
        {/* sun */}
        <div className="absolute right-3 top-3 h-6 w-6 rounded-full bg-yellow-300/80 shadow-[0_0_24px_4px_rgba(253,224,71,0.4)]" />
      </div>

      {/* sticky note */}
      <div className="absolute left-6 top-8 -rotate-6 rounded-sm bg-yellow-200/90 px-2 py-1 text-[10px] font-mono text-black shadow-md">
        DO NOT FEED
        <br />
        THE CAT
      </div>

      {/* plant */}
      <div className="absolute left-3 bottom-3 text-3xl select-none">🪴</div>
      {/* mug */}
      <div className="absolute right-12 bottom-[110px] text-2xl select-none">☕</div>

      {/* desk */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#1a1d2a] to-[#11131c] border-t border-white/10" />
      <div className="absolute bottom-[95px] left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white/15 to-transparent" />

      {/* monitor */}
      <div className="absolute bottom-[88px] left-1/2 -translate-x-1/2 w-64">
        <div className="mx-auto h-1.5 w-20 rounded-b-md bg-white/10" />
      </div>
      <div className="absolute bottom-[96px] left-1/2 -translate-x-1/2 h-36 w-64 rounded-xl border border-white/10 bg-[#0b0f1c] shadow-glow-soft overflow-hidden">
        <div className="h-4 bg-white/[0.03] border-b border-white/5 flex items-center gap-1 px-2">
          <span className="h-1.5 w-1.5 rounded-full bg-red-400/70" />
          <span className="h-1.5 w-1.5 rounded-full bg-yellow-300/70" />
          <span className="h-1.5 w-1.5 rounded-full bg-green-400/70" />
        </div>
        <TerminalLines />
        <div className="absolute inset-0 pointer-events-none scanlines opacity-40" />
      </div>

      {/* cat sits ON the monitor */}
      <div className="absolute bottom-[110px] left-1/2 -translate-x-1/2">
        <CatAvatar />
      </div>

      {/* floor shadow */}
      <div className="absolute bottom-[80px] left-1/2 -translate-x-1/2 h-3 w-40 rounded-full bg-black/60 blur-md" />
    </motion.div>
  );
}

function TerminalLines() {
  const lines = [
    "$ npm run deploy --prod",
    "▸ building... 47 warnings",
    "▸ uploading bundle (8.2mb)",
    "▸ 🐈 cat detected on enter key",
    "✓ deployed in 4m 12s",
    "$ tail -f /var/log/prod.log",
    "ERR: undefined is not a function",
    "WARN: meow received",
  ];
  return (
    <div className="p-2 font-mono text-[9px] leading-[1.3] text-green-300/80">
      {lines.map((l, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 1, 0.5, 1] }}
          transition={{ delay: i * 0.4, duration: 4, repeat: Infinity, repeatDelay: 8 }}
        >
          {l}
        </motion.div>
      ))}
    </div>
  );
}
