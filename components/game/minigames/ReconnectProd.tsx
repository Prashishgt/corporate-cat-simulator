"use client";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";

const TIME_MS = 6000;
const HEX = "0123456789ABCDEF";

function genCode() {
  let s = "";
  for (let i = 0; i < 6; i++) s += HEX[Math.floor(Math.random() * 16)];
  return s;
}

export function ReconnectProd({ onFinish }: { onFinish: (won: boolean) => void }) {
  const [code] = useState(genCode);
  const [typed, setTyped] = useState("");
  const [showCode, setShowCode] = useState(true);
  const [now, setNow] = useState(Date.now());
  const startRef = useRef(Date.now());
  const [done, setDone] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShowCode(false), 1800);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 100);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (done) return;
    if (now - startRef.current > TIME_MS) {
      setDone(true);
      setTimeout(() => onFinish(false), 700);
    }
  }, [now, done, onFinish]);

  useEffect(() => {
    if (done) return;
    if (typed.length === 6) {
      const won = typed.toUpperCase() === code;
      setDone(true);
      setTimeout(() => onFinish(won), 700);
    }
  }, [typed, code, done, onFinish]);

  const elapsed = now - startRef.current;
  const remaining = Math.max(0, TIME_MS - elapsed);
  const pct = (remaining / TIME_MS) * 100;

  return (
    <div className="font-mono text-sm">
      <div className="rounded-lg border border-white/10 bg-black p-3 min-h-[140px]">
        <div className="text-green-300/85">$ ssh prod-us-east1</div>
        <div className="text-green-300/85">enter access code:</div>
        <div className="mt-2 text-2xl tracking-[0.4em] text-center">
          {showCode ? <span className="text-warn">{code}</span> : <span className="text-muted/30">- - - - - -</span>}
        </div>
        <div className="mt-3 text-[11px] text-muted">your input:</div>
        <input
          autoFocus
          value={typed}
          maxLength={6}
          onChange={(e) => setTyped(e.target.value.replace(/[^0-9a-fA-F]/g, "").toUpperCase())}
          spellCheck={false}
          className="w-full mt-1 bg-transparent border-b border-white/10 outline-none tracking-[0.4em] text-xl text-center"
        />
      </div>
      <div className="mt-3 h-1.5 rounded-full bg-white/5 overflow-hidden">
        <div
          className="h-full rounded-full"
          style={{
            width: `${pct}%`,
            background: pct > 30 ? "linear-gradient(90deg, hsl(150 70% 55%), hsl(42 100% 62%))" : "hsl(0 80% 65%)",
          }}
        />
      </div>
      <div className="mt-2 flex items-center justify-between text-[11px] text-muted">
        <span>memorize fast. then type.</span>
        <Button size="sm" variant="ghost" onClick={() => onFinish(false)}>give up</Button>
      </div>
    </div>
  );
}
