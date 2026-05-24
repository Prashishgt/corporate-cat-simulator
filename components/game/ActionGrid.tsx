"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ACTIONS } from "@/lib/game/actions";
import { useGame } from "@/lib/game/store";
import { cn } from "@/lib/utils";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { STAT_META, type StatKey } from "@/lib/game/stats";

export function ActionGrid() {
  const takeAction = useGame((s) => s.takeAction);
  const cooldowns = useGame((s) => s.cooldowns);
  const pendingEvent = useGame((s) => s.pendingEvent);
  const gameOver = useGame((s) => s.gameOver);

  return (
    <div className="panel-pad">
      <div className="flex items-center justify-between mb-3">
        <span className="label">Actions</span>
        <span className="text-[10px] text-muted font-mono">press 1-0</span>
      </div>
      <TooltipProvider delayDuration={200}>
        <div className="grid grid-cols-2 gap-2 md:grid-cols-3 xl:grid-cols-2 2xl:grid-cols-3">
          {ACTIONS.map((a) => {
            const cdEnd = cooldowns[a.id] ?? 0;
            return (
              <Tooltip key={a.id}>
                <TooltipTrigger asChild>
                  <ActionButton
                    actionId={a.id}
                    emoji={a.emoji}
                    label={a.label}
                    hotkey={a.hotkey}
                    cooldownMs={a.cooldownMs}
                    cooldownEnd={cdEnd}
                    onClick={() => takeAction(a.id)}
                    disabled={!!pendingEvent || gameOver}
                  />
                </TooltipTrigger>
                <TooltipContent side="top" className="max-w-[260px]">
                  <div className="space-y-1">
                    <div className="font-medium">{a.label}</div>
                    <div className="flex flex-wrap gap-1">
                      {Object.entries(a.deltas).map(([k, v]) => {
                        const meta = STAT_META[k as StatKey];
                        const pos = (v ?? 0) > 0;
                        return (
                          <span
                            key={k}
                            className={cn(
                              "rounded px-1.5 py-0.5 text-[10px] font-mono",
                              pos ? "bg-danger/15 text-danger" : "bg-success/15 text-success"
                            )}
                          >
                            {meta.emoji} {pos ? "+" : ""}{v}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                </TooltipContent>
              </Tooltip>
            );
          })}
        </div>
      </TooltipProvider>
    </div>
  );
}

function ActionButton({
  actionId,
  emoji,
  label,
  hotkey,
  cooldownMs,
  cooldownEnd,
  onClick,
  disabled,
}: {
  actionId: string;
  emoji: string;
  label: string;
  hotkey?: string;
  cooldownMs: number;
  cooldownEnd: number;
  onClick: () => void;
  disabled?: boolean;
}) {
  const [now, setNow] = useState(() => Date.now());
  const onCd = cooldownEnd > now;
  useEffect(() => {
    if (!onCd) return;
    const id = setInterval(() => setNow(Date.now()), 60);
    return () => clearInterval(id);
  }, [onCd, cooldownEnd]);

  const remaining = Math.max(0, cooldownEnd - now);
  const pct = onCd ? remaining / cooldownMs : 0;

  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      disabled={disabled || onCd}
      data-action={actionId}
      className={cn(
        "btn-corp group relative overflow-hidden",
        disabled && "opacity-40"
      )}
    >
      {onCd && (
        <div
          className="absolute inset-y-0 left-0 bg-white/[0.04]"
          style={{ width: `${pct * 100}%` }}
        />
      )}
      <span className="relative z-10 text-lg leading-none">{emoji}</span>
      <span className="relative z-10 flex-1 truncate text-[12.5px]">{label}</span>
      {hotkey && (
        <span className="relative z-10 ml-auto rounded border border-white/10 bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-muted">
          {hotkey}
        </span>
      )}
    </motion.button>
  );
}
