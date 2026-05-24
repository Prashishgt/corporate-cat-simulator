"use client";
import { motion } from "framer-motion";
import { useGame } from "@/lib/game/store";
import { CAREERS, CAREER_LIST } from "@/lib/game/careers";
import { cn } from "@/lib/utils";

export function CareersApp() {
  const careerId = useGame((s) => s.careerId);
  const careerXP = useGame((s) => s.careerXP);
  const promote = useGame((s) => s.promote);
  const current = CAREERS[careerId];
  const need = current.xpToNext ?? 0;
  const pct = need ? Math.min(100, Math.floor((careerXP / need) * 100)) : 100;

  return (
    <div className="h-full flex flex-col">
      <div className="p-3 border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-accent/30 to-accent-2/20 text-2xl shadow-glow-soft">
            {current.emoji}
          </div>
          <div className="leading-tight">
            <div className="text-sm font-semibold">{current.name}</div>
            <div className="text-[11px] text-muted">{current.tagline}</div>
          </div>
        </div>
        {need > 0 ? (
          <div className="mt-3">
            <div className="flex items-center justify-between mb-1 text-[10px] text-muted font-mono">
              <span>XP toward next role</span>
              <span>
                {careerXP}/{need}
              </span>
            </div>
            <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
              <motion.div
                animate={{ width: `${pct}%` }}
                transition={{ type: "spring", stiffness: 160, damping: 24 }}
                className="h-full rounded-full"
                style={{
                  background: "linear-gradient(90deg, hsl(var(--accent)), hsl(var(--accent-2)))",
                }}
              />
            </div>
            {pct >= 100 && (
              <button
                onClick={promote}
                className="mt-2 w-full text-xs btn-corp justify-center"
              >
                🎉 Promote me (consequences unknown)
              </button>
            )}
          </div>
        ) : (
          <div className="mt-3 text-[11px] text-muted italic">no further promotions. this is it.</div>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        <div className="label">Path</div>
        {CAREER_LIST.map((c) => (
          <div
            key={c.id}
            className={cn(
              "rounded-lg border p-2.5",
              c.id === careerId
                ? "border-accent/40 bg-accent/[0.06] shadow-glow-soft"
                : "border-white/5 bg-white/[0.02]"
            )}
          >
            <div className="flex items-center gap-2">
              <span className="text-xl">{c.emoji}</span>
              <span className="text-sm font-medium">{c.name}</span>
              <span className="ml-auto chip text-[10px]">×{c.salaryMul.toFixed(1)} pay</span>
            </div>
            <div className="text-[11px] text-muted mt-0.5 italic">{c.tagline}</div>
            <div className="text-[11.5px] mt-1">{c.description}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
