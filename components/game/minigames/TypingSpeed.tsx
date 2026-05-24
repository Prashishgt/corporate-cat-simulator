"use client";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";

const PROMPTS = [
  "synergistic vertical integration leveraging blockchain",
  "we are circling back on the action items from yesterday",
  "let us put a pin in that and revisit at the next sync",
  "the cat is the most productive employee on the floor",
];

const TARGET_WPM = 38;

export function TypingSpeed({ onFinish }: { onFinish: (won: boolean) => void }) {
  const [target] = useState(() => PROMPTS[Math.floor(Math.random() * PROMPTS.length)]!);
  const [typed, setTyped] = useState("");
  const startRef = useRef<number | null>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (done) return;
    if (typed.length === 0) return;
    if (!startRef.current) startRef.current = Date.now();
    if (typed === target) {
      const dur = (Date.now() - (startRef.current ?? Date.now())) / 1000;
      const words = target.split(" ").length;
      const wpm = (words / dur) * 60;
      const won = wpm >= TARGET_WPM;
      setDone(true);
      setTimeout(() => onFinish(won), 700);
    }
  }, [typed, target, done, onFinish]);

  return (
    <div>
      <div className="text-[10px] uppercase tracking-wider text-muted mb-2 font-mono">target ≥ {TARGET_WPM} wpm</div>
      <div className="rounded-xl border border-white/10 bg-panel-2/60 p-4 font-mono text-[13px] leading-relaxed">
        <span className="text-success">{target.slice(0, typed.length)}</span>
        <span className="text-muted">{target.slice(typed.length)}</span>
      </div>
      <textarea
        autoFocus
        value={typed}
        onChange={(e) => {
          const v = e.target.value;
          if (target.startsWith(v)) setTyped(v);
        }}
        rows={3}
        spellCheck={false}
        className="mt-3 w-full rounded-xl border border-white/10 bg-panel-2/30 p-3 font-mono text-sm outline-none focus:border-accent/40"
        placeholder="start typing…"
      />
      <div className="mt-2 flex items-center justify-between text-[11px] text-muted">
        <span>backspace allowed. typos block progress.</span>
        <Button size="sm" variant="ghost" onClick={() => onFinish(false)}>give up</Button>
      </div>
    </div>
  );
}
