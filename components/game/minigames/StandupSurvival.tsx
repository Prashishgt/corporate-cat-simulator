"use client";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

const SCRIPT = [
  { who: "brad", line: "yesterday: shipped. today: shipping. no blockers.", target: false },
  { who: "priya", line: "designing. always designing. no blockers.", target: false },
  { who: "dave", line: "okay! any blockers?", target: true },
  { who: "intern", line: "i'm still figuring out which slack to use.", target: false },
  { who: "qa.jess", line: "reopening 3 bugs. otherwise good.", target: false },
];

const WINDOW_MS = 1100;
const LINE_MS = 1500;

export function StandupSurvival({ onFinish }: { onFinish: (won: boolean) => void }) {
  const [i, setI] = useState(0);
  const [startedAt, setStartedAt] = useState(Date.now());
  const [result, setResult] = useState<"playing" | "won" | "lost">("playing");

  useEffect(() => {
    if (result !== "playing") return;
    const t = setTimeout(() => {
      if (i + 1 >= SCRIPT.length) {
        // never hit space → lose
        setResult("lost");
        setTimeout(() => onFinish(false), 900);
      } else {
        setI((x) => x + 1);
        setStartedAt(Date.now());
      }
    }, LINE_MS);
    return () => clearTimeout(t);
  }, [i, result, onFinish]);

  useEffect(() => {
    if (result !== "playing") return;
    function onKey(e: KeyboardEvent) {
      if (e.code !== "Space") return;
      e.preventDefault();
      const cur = SCRIPT[i]!;
      const within = Date.now() - startedAt;
      if (cur.target && within >= 200 && within <= 200 + WINDOW_MS) {
        setResult("won");
        setTimeout(() => onFinish(true), 900);
      } else {
        setResult("lost");
        setTimeout(() => onFinish(false), 900);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [i, startedAt, result, onFinish]);

  const cur = SCRIPT[i]!;
  return (
    <div>
      <div className="text-[10px] uppercase tracking-wider text-muted mb-2 font-mono">in the call…</div>
      <div className="rounded-xl border border-white/10 bg-panel-2/60 p-4 min-h-[120px] grid place-items-center text-center">
        {result === "playing" ? (
          <div>
            <div className="text-[10px] text-muted">@{cur.who}</div>
            <div className="text-lg mt-1">{cur.line}</div>
          </div>
        ) : result === "won" ? (
          <div className="text-success font-medium">✅ "all good" — landed perfectly.</div>
        ) : (
          <div className="text-danger font-medium">❌ awkward.</div>
        )}
      </div>
      <div className="mt-3 flex items-center justify-between text-[11px] text-muted">
        <span>tap SPACE the moment they ask YOU.</span>
        <Button size="sm" variant="ghost" onClick={() => onFinish(false)}>forfeit</Button>
      </div>
    </div>
  );
}
