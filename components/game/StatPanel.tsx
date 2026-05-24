"use client";
import { motion } from "framer-motion";
import { useGame } from "@/lib/game/store";
import { STAT_META, burnout, type StatKey } from "@/lib/game/stats";
import { ACHIEVEMENTS } from "@/lib/game/achievements";
import { cn } from "@/lib/utils";

export function StatPanel() {
  const stats = useGame((s) => s.stats);
  const achievements = useGame((s) => s.achievements);
  const bo = burnout(stats);

  return (
    <div className="space-y-3">
      <div className="panel-pad">
        <div className="flex items-center justify-between mb-3">
          <span className="label">Vital Stats</span>
          <span className="chip font-mono text-[10px]">live</span>
        </div>
        <div className="space-y-2.5">
          {(Object.keys(STAT_META) as StatKey[]).map((k) => (
            <StatBar key={k} k={k} value={stats[k]} />
          ))}
        </div>
      </div>

      <div className="panel-pad">
        <div className="flex items-center justify-between mb-2">
          <span className="label">Burnout Meter</span>
          <span className="font-mono text-sm">{bo}%</span>
        </div>
        <div className="relative h-2 w-full overflow-hidden rounded-full bg-white/5">
          <motion.div
            initial={false}
            animate={{ width: `${bo}%` }}
            transition={{ type: "spring", stiffness: 120, damping: 22 }}
            className="absolute inset-y-0 left-0 rounded-full"
            style={{
              background:
                "linear-gradient(90deg, hsl(150 70% 55%) 0%, hsl(42 100% 62%) 50%, hsl(0 80% 65%) 100%)",
            }}
          />
        </div>
        <div className="mt-2 text-[11px] text-muted">
          {bo < 30
            ? "Vibe: rested. Suspiciously fine."
            : bo < 60
            ? "Vibe: standard corporate dread."
            : bo < 85
            ? "Vibe: writing notes-app manifestos at 2am."
            : "Vibe: one bad slack from a LinkedIn post."}
        </div>
      </div>

      <div className="panel-pad">
        <div className="flex items-center justify-between mb-2">
          <span className="label">Achievements</span>
          <span className="font-mono text-xs text-muted">
            {Object.keys(achievements).length}/{ACHIEVEMENTS.length}
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {ACHIEVEMENTS.map((a) => {
            const unlocked = !!achievements[a.id];
            return (
              <span
                key={a.id}
                title={`${a.title} — ${a.description}`}
                className={cn(
                  "inline-flex h-7 w-7 items-center justify-center rounded-md border text-base transition",
                  unlocked
                    ? "border-accent/40 bg-accent/10 shadow-glow-soft"
                    : "border-white/5 bg-white/[0.02] grayscale opacity-40"
                )}
              >
                {a.emoji}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function StatBar({ k, value }: { k: StatKey; value: number }) {
  const meta = STAT_META[k];
  const high = value >= 75;
  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <span className="flex items-center gap-1.5 text-xs text-ink/90">
          <span className="text-base leading-none">{meta.emoji}</span>
          {meta.label}
        </span>
        <span className={cn("font-mono text-xs", high ? "text-danger" : "text-muted")}>
          {Math.round(value)}
        </span>
      </div>
      <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-white/5">
        <motion.div
          initial={false}
          animate={{ width: `${value}%` }}
          transition={{ type: "spring", stiffness: 160, damping: 24 }}
          className="absolute inset-y-0 left-0 rounded-full"
          style={{
            background: `linear-gradient(90deg, hsl(${meta.hue}) 0%, hsl(${meta.hue} / 0.6) 100%)`,
            boxShadow: high ? `0 0 12px hsl(${meta.hue} / 0.6)` : undefined,
          }}
        />
      </div>
    </div>
  );
}
