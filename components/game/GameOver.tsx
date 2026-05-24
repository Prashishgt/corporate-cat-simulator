"use client";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useGame } from "@/lib/game/store";
import { ACHIEVEMENTS_BY_ID } from "@/lib/game/achievements";
import { fmtMoney } from "@/lib/utils";

export function GameOver() {
  const reason = useGame((s) => s.gameOverReason);
  const day = useGame((s) => s.day);
  const salary = useGame((s) => s.salary);
  const achievements = useGame((s) => s.achievements);
  const newRun = useGame((s) => s.newRun);

  const unlocked = Object.keys(achievements);

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/70 backdrop-blur-md p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 240, damping: 22 }}
        className="panel max-w-lg w-full p-7 text-center"
      >
        <div className="text-6xl mb-2">😿</div>
        <h2 className="text-2xl font-semibold gradient-text">Career Over</h2>
        <p className="mt-2 text-pretty text-ink/90">{reason}</p>
        <div className="mt-5 grid grid-cols-3 gap-2 text-xs">
          <Stat label="Day" value={`${day}`} />
          <Stat label="Total Earned" value={fmtMoney(salary)} />
          <Stat label="Achievements" value={`${unlocked.length}`} />
        </div>
        {unlocked.length > 0 && (
          <div className="mt-4 flex flex-wrap justify-center gap-1">
            {unlocked.map((id) => {
              const a = ACHIEVEMENTS_BY_ID[id];
              if (!a) return null;
              return (
                <span
                  key={id}
                  title={a.title}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-accent/30 bg-accent/10 text-base"
                >
                  {a.emoji}
                </span>
              );
            })}
          </div>
        )}
        <div className="mt-6 flex items-center justify-center gap-2">
          <Button onClick={newRun}>Start a new run →</Button>
        </div>
        <div className="mt-3 text-[11px] text-muted font-mono italic">
          your LinkedIn is now: "open to work · seeking sunbeam"
        </div>
      </motion.div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-white/5 bg-white/[0.02] py-2">
      <div className="text-[10px] uppercase tracking-wider text-muted">{label}</div>
      <div className="font-mono text-base">{value}</div>
    </div>
  );
}
