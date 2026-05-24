"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Cat, Wifi, MousePointer2 } from "lucide-react";
import { useWM } from "@/lib/wm/store";
import { useGame } from "@/lib/game/store";
import { APPS_BY_ID } from "@/lib/wm/apps";
import { CAREERS } from "@/lib/game/careers";
import { burnout } from "@/lib/game/stats";
import { fmtMoney, cn } from "@/lib/utils";
import { StartMenu } from "./StartMenu";

export function Taskbar() {
  const windows = useWM((s) => s.windows);
  const focusZ = useWM((s) => s.focusZ);
  const focus = useWM((s) => s.focus);
  const restore = useWM((s) => s.restore);
  const minimize = useWM((s) => s.minimize);
  const startOpen = useWM((s) => s.startOpen);
  const setStartOpen = useWM((s) => s.setStartOpen);
  const togglePaw = useGame((s) => s.togglePawCursor);
  const pawCursor = useGame((s) => s.pawCursor);

  const day = useGame((s) => s.day);
  const salary = useGame((s) => s.salary);
  const stats = useGame((s) => s.stats);
  const careerId = useGame((s) => s.careerId);
  const career = CAREERS[careerId];
  const bo = burnout(stats);

  const [clock, setClock] = useState(() => makeClock());
  useEffect(() => {
    const id = setInterval(() => setClock(makeClock()), 5000);
    return () => clearInterval(id);
  }, []);

  const arr = Object.values(windows).sort((a, b) => a.z - b.z);

  return (
    <>
      <div className="absolute bottom-0 left-0 right-0 z-40 h-12 bg-panel/85 backdrop-blur-md border-t border-white/5 flex items-center gap-1.5 px-2">
        {/* Start */}
        <button
          onClick={() => setStartOpen(!startOpen)}
          className={cn(
            "flex items-center gap-1.5 h-9 px-2.5 rounded-lg border transition",
            startOpen
              ? "bg-accent/15 border-accent/40 text-ink shadow-glow-soft"
              : "border-white/10 hover:bg-white/5 hover:border-white/20"
          )}
          title="Start"
        >
          <Cat className="h-4 w-4 text-accent" />
          <span className="text-xs font-medium">Start</span>
        </button>

        <div className="h-6 w-px bg-white/10 mx-1" />

        {/* Window pills */}
        <div className="flex-1 flex items-center gap-1 overflow-x-auto no-scrollbar">
          {arr.map((w) => {
            const focused = w.z === focusZ && !w.minimized;
            return (
              <button
                key={w.id}
                onClick={() => {
                  if (w.minimized) restore(w.id);
                  if (focused) minimize(w.id);
                  else focus(w.id);
                }}
                className={cn(
                  "h-8 px-2 rounded-md flex items-center gap-1.5 text-xs border transition max-w-[160px]",
                  focused
                    ? "bg-white/10 border-white/15 text-ink"
                    : "border-transparent text-muted hover:bg-white/5"
                )}
                title={w.title}
              >
                <span className="text-base leading-none">{APPS_BY_ID[w.appId]?.icon ?? w.icon}</span>
                <span className="truncate">{w.title}</span>
              </button>
            );
          })}
        </div>

        {/* System tray */}
        <div className="flex items-center gap-2">
          <BurnoutMicro pct={bo} />
          <span className="chip text-[10px] font-mono">{career.emoji} {career.name}</span>
          <span className="chip text-[10px] font-mono">Day {day}</span>
          <span className="chip text-[10px] font-mono text-success">{fmtMoney(salary)}</span>
          <Wifi className="h-3.5 w-3.5 text-muted" />
          <button
            onClick={togglePaw}
            className={cn("grid h-7 w-7 place-items-center rounded-md hover:bg-white/10", pawCursor ? "text-accent" : "text-muted")}
            title="Toggle paw cursor"
          >
            {pawCursor ? <span className="text-base">🐾</span> : <MousePointer2 className="h-3.5 w-3.5" />}
          </button>
          <span className="font-mono text-[11px] text-muted px-2 border-l border-white/10 ml-1">
            {clock}
          </span>
        </div>
      </div>

      {startOpen && <StartMenu onClose={() => setStartOpen(false)} />}
    </>
  );
}

function BurnoutMicro({ pct }: { pct: number }) {
  return (
    <div className="hidden md:flex items-center gap-1.5">
      <span className="text-[10px] text-muted font-mono">BO</span>
      <div className="h-1.5 w-24 rounded-full bg-white/5 overflow-hidden">
        <motion.div
          animate={{ width: `${pct}%` }}
          transition={{ type: "spring", stiffness: 120, damping: 22 }}
          className="h-full rounded-full"
          style={{
            background:
              "linear-gradient(90deg, hsl(150 70% 55%), hsl(42 100% 62%) 60%, hsl(0 80% 65%))",
          }}
        />
      </div>
    </div>
  );
}

function makeClock() {
  const d = new Date();
  const hh = d.getHours().toString().padStart(2, "0");
  const mm = d.getMinutes().toString().padStart(2, "0");
  return `${hh}:${mm}`;
}
