"use client";
import { motion } from "framer-motion";
import { useEffect } from "react";
import { useGame } from "@/lib/game/store";
import { ENDINGS } from "@/lib/game/endings";
import { ACHIEVEMENTS_BY_ID } from "@/lib/game/achievements";
import { Button } from "@/components/ui/button";
import { COSMETICS_BY_ID } from "@/lib/game/cosmetics";
import { fmtMoney, cn } from "@/lib/utils";

export function EndingSequence() {
  const endingId = useGame((s) => s.endingId);
  const reason = useGame((s) => s.gameOverReason);
  const day = useGame((s) => s.day);
  const salary = useGame((s) => s.salary);
  const achievements = useGame((s) => s.achievements);
  const runStats = useGame((s) => s.runStats);
  const stats = useGame((s) => s.stats);
  const newRun = useGame((s) => s.newRun);
  const unlock = useGame((s) => s.unlockCosmetic);

  const ending = endingId ? ENDINGS[endingId] : ENDINGS["burnout"];

  // Unlock ending-bound cosmetics
  useEffect(() => {
    if (!endingId) return;
    if (ending.unlocks) ending.unlocks.forEach((c) => unlock(c));
  }, [endingId, ending, unlock]);

  const unlockedAch = Object.keys(achievements);

  return (
    <div className="fixed inset-0 z-[100] grid place-items-center bg-black/85 backdrop-blur-md p-4">
      <motion.div
        initial={getInitial(ending.animation)}
        animate={getAnimate(ending.animation)}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="panel max-w-2xl w-full p-7"
      >
        <div className="flex items-start gap-3 mb-4">
          <motion.div
            initial={{ scale: 0.5, rotate: -20, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 220, damping: 18, delay: 0.2 }}
            className="text-6xl"
          >
            {ending.emoji}
          </motion.div>
          <div className="leading-tight">
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase tracking-wider text-accent font-mono">Ending</span>
              <span className={cn(
                "rounded-md px-1.5 py-0.5 text-[10px] font-mono",
                ending.tier === "S" && "bg-warn/15 text-warn",
                ending.tier === "A" && "bg-success/15 text-success",
                ending.tier === "B" && "bg-accent/15 text-accent",
                ending.tier === "C" && "bg-white/5 text-muted",
                ending.tier === "F" && "bg-danger/15 text-danger"
              )}>tier {ending.tier}</span>
            </div>
            <h2 className="text-2xl font-semibold gradient-text mt-0.5">{ending.title}</h2>
            <div className="text-[12px] text-muted italic mt-0.5">{ending.tagline}</div>
          </div>
        </div>

        <p className="text-pretty text-sm text-ink/90">{ending.flavor}</p>
        {reason && <p className="text-pretty text-[12px] text-muted italic mt-2">{reason}</p>}

        <div className="mt-5 grid grid-cols-2 md:grid-cols-4 gap-2">
          <Stat label="Days" value={`${day}`} />
          <Stat label="Earned" value={fmtMoney(salary)} />
          <Stat label="Bosses" value={`${runStats.bossesBeaten}`} />
          <Stat label="Minigames" value={`${runStats.minigamesWon}/${runStats.minigamesPlayed}`} />
          <Stat label="Peak Burnout" value={`${runStats.peakBurnout}%`} />
          <Stat label="Gossip Denied" value={`${runStats.totalGossipDenied}`} />
          <Stat label="Achievements" value={`${unlockedAch.length}`} />
          <Stat label="Final Loyalty" value={`${Math.round(stats.corporateLoyalty)}`} />
        </div>

        {ending.unlocks && ending.unlocks.length > 0 && (
          <div className="mt-4 rounded-lg border border-accent/30 bg-accent/5 p-3">
            <div className="text-[10px] uppercase tracking-wider text-accent mb-1.5">Unlocked</div>
            <div className="flex flex-wrap gap-2">
              {ending.unlocks.map((id) => {
                const c = COSMETICS_BY_ID[id];
                if (!c) return null;
                return (
                  <span key={id} className="chip text-xs">
                    {c.emoji} {c.name}
                  </span>
                );
              })}
            </div>
          </div>
        )}

        {unlockedAch.length > 0 && (
          <div className="mt-4">
            <div className="text-[10px] uppercase tracking-wider text-muted mb-1.5">Achievements this run</div>
            <div className="flex flex-wrap gap-1">
              {unlockedAch.map((id) => {
                const a = ACHIEVEMENTS_BY_ID[id];
                if (!a) return null;
                return (
                  <span
                    key={id}
                    title={a.title}
                    className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-accent/30 bg-accent/10 text-sm"
                  >
                    {a.emoji}
                  </span>
                );
              })}
            </div>
          </div>
        )}

        <div className="mt-6 flex items-center justify-between">
          <div className="text-[11px] text-muted font-mono italic">{ending.closingLine}</div>
          <Button onClick={newRun}>Try again →</Button>
        </div>
      </motion.div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-white/5 bg-white/[0.02] py-2 px-2 text-center">
      <div className="text-[10px] uppercase tracking-wider text-muted">{label}</div>
      <div className="font-mono text-sm mt-0.5">{value}</div>
    </div>
  );
}

function getInitial(anim: string) {
  switch (anim) {
    case "shatter": return { opacity: 0, scale: 1.2, rotate: 3 };
    case "zoomout": return { opacity: 0, scale: 1.3 };
    case "crt-off": return { opacity: 0, scaleY: 0.02 };
    case "ascend": return { opacity: 0, y: 30, scale: 0.95 };
    default: return { opacity: 0, y: 10 };
  }
}
function getAnimate(anim: string) {
  switch (anim) {
    case "shatter": return { opacity: 1, scale: 1, rotate: 0 };
    case "zoomout": return { opacity: 1, scale: 1 };
    case "crt-off": return { opacity: 1, scaleY: 1 };
    case "ascend": return { opacity: 1, y: 0, scale: 1 };
    default: return { opacity: 1, y: 0 };
  }
}
