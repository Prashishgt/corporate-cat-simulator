"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { useGame } from "@/lib/game/store";
import { BOSSES } from "@/lib/game/bosses";
import { ABILITIES } from "@/lib/game/boss-abilities";

export function BossOverlay() {
  const boss = useGame((s) => s.activeBoss);
  if (!boss) return null;
  const def = BOSSES[boss.bossId];
  const pct = Math.max(0, Math.min(100, (boss.hp / def.hp) * 100));

  return (
    <>
      {/* danger vignette */}
      <div
        className="pointer-events-none fixed inset-0 z-[55]"
        style={{
          background: "radial-gradient(circle at 50% 0%, hsl(0 80% 30% / 0.18), transparent 60%)",
        }}
      />
      <motion.div
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -80, opacity: 0 }}
        transition={{ type: "spring", stiffness: 240, damping: 20 }}
        className="fixed top-2 left-1/2 -translate-x-1/2 z-[70] panel px-4 py-2.5 min-w-[420px] max-w-[640px]"
        style={{ boxShadow: "0 0 0 1px hsl(0 80% 60% / 0.4), 0 20px 60px -20px hsl(0 80% 50% / 0.6)" }}
      >
        <div className="flex items-center gap-3">
          <motion.div
            animate={{ scale: [1, 1.06, 1], rotate: [-2, 2, -2] }}
            transition={{ duration: 2.4, repeat: Infinity }}
            className="grid h-10 w-10 place-items-center rounded-xl border border-danger/40 bg-danger/10 text-2xl"
          >
            {def.emoji}
          </motion.div>
          <div className="leading-tight">
            <div className="text-[10px] uppercase tracking-wider text-danger font-mono">Boss Encounter</div>
            <div className="text-sm font-semibold">{def.name}</div>
            <div className="text-[11px] text-muted italic">{def.title}</div>
          </div>
          <div className="ml-auto text-right">
            <div className="text-[10px] text-muted font-mono">HP</div>
            <div className="text-sm font-mono">{Math.max(0, boss.hp)}/{def.hp}</div>
          </div>
        </div>

        <div className="mt-2 h-2 rounded-full bg-white/5 overflow-hidden">
          <motion.div
            animate={{ width: `${pct}%` }}
            transition={{ type: "spring", stiffness: 160, damping: 22 }}
            className="h-full rounded-full"
            style={{
              background: "linear-gradient(90deg, hsl(0 80% 65%), hsl(0 80% 45%))",
              boxShadow: "0 0 12px hsl(0 80% 60% / 0.5)",
            }}
          />
        </div>

        <AnimatePresence>
          {boss.pendingAbility && <AbilityTelegraph abilityId={boss.pendingAbility.id} landsAt={boss.pendingAbility.landsAt} />}
        </AnimatePresence>
      </motion.div>
    </>
  );
}

function AbilityTelegraph({ abilityId, landsAt }: { abilityId: string; landsAt: number }) {
  const def = ABILITIES[abilityId as keyof typeof ABILITIES];
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 100);
    return () => clearInterval(id);
  }, []);
  const remaining = Math.max(0, landsAt - now);
  return (
    <motion.div
      initial={{ opacity: 0, y: -4 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="mt-2 flex items-center gap-2 rounded-md border border-warn/30 bg-warn/5 px-2 py-1.5 text-[11.5px]"
    >
      <span className="font-mono text-warn">⚠</span>
      <span className="text-ink/90">{def.telegraph}</span>
      <span className="ml-auto font-mono text-[10px] text-muted">in {(remaining / 1000).toFixed(1)}s</span>
    </motion.div>
  );
}
