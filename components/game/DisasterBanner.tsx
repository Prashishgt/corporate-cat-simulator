"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useGame } from "@/lib/game/store";
import { DISASTERS } from "@/lib/game/disasters";

export function DisasterBanner() {
  const dis = useGame((s) => s.activeDisaster);
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    if (!dis) return;
    const id = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(id);
  }, [dis]);
  if (!dis) return null;
  const def = DISASTERS[dis.id];
  const remaining = Math.max(0, dis.endsAt - now);
  const total = def.durationMs;
  const pct = (remaining / total) * 100;

  return (
    <motion.div
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: -40, opacity: 0 }}
      transition={{ type: "spring", stiffness: 240, damping: 22 }}
      className="fixed top-2 right-2 z-[65] panel px-3 py-2 max-w-[420px]"
      style={{ boxShadow: "0 0 0 1px hsl(42 100% 50% / 0.4), 0 14px 40px -16px hsl(42 100% 50% / 0.5)" }}
    >
      <div className="flex items-center gap-2">
        <motion.span
          animate={{ rotate: [-6, 6, -6] }}
          transition={{ duration: 1.4, repeat: Infinity }}
          className="text-xl leading-none"
        >
          {def.emoji}
        </motion.span>
        <div className="leading-tight">
          <div className="text-[10px] uppercase tracking-wider text-warn font-mono">Disaster</div>
          <div className="text-xs font-medium">{def.title}</div>
        </div>
        <div className="ml-auto font-mono text-[10px] text-muted">
          {(remaining / 1000).toFixed(0)}s
        </div>
      </div>
      <div className="text-[11px] text-muted mt-1 text-pretty">{def.message}</div>
      <div className="mt-1.5 h-1 rounded-full bg-white/5 overflow-hidden">
        <div
          className="h-full rounded-full transition-[width]"
          style={{
            width: `${pct}%`,
            background: "linear-gradient(90deg, hsl(42 100% 62%), hsl(0 80% 65%))",
          }}
        />
      </div>
      {def.affectedSystems.length > 0 && (
        <div className="mt-1.5 flex flex-wrap gap-1">
          {def.affectedSystems.map((s) => (
            <span key={s} className="chip text-[9px]">{s}</span>
          ))}
        </div>
      )}
    </motion.div>
  );
}
