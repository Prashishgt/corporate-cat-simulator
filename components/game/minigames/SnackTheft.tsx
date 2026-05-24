"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const HOLD_TARGET = 3000; // ms of accumulated hold needed
const SPOT_LIMIT = 100;

export function SnackTheft({ onFinish }: { onFinish: (won: boolean) => void }) {
  const [holding, setHolding] = useState(false);
  const [accum, setAccum] = useState(0);
  const [proximity, setProximity] = useState(0);
  const [done, setDone] = useState(false);
  const lastTickRef = useRef(Date.now());

  useEffect(() => {
    if (done) return;
    const id = setInterval(() => {
      const now = Date.now();
      const dt = now - lastTickRef.current;
      lastTickRef.current = now;
      if (holding) {
        setAccum((a) => Math.min(HOLD_TARGET, a + dt));
        setProximity((p) => Math.min(SPOT_LIMIT, p + dt / 18));
      } else {
        setProximity((p) => Math.max(0, p - dt / 28));
      }
    }, 60);
    return () => clearInterval(id);
  }, [holding, done]);

  useEffect(() => {
    if (done) return;
    if (proximity >= SPOT_LIMIT) {
      setDone(true);
      setTimeout(() => onFinish(false), 700);
    }
    if (accum >= HOLD_TARGET && !holding) {
      // need to release before bar fills
      setDone(true);
      setTimeout(() => onFinish(true), 700);
    }
  }, [proximity, accum, holding, done, onFinish]);

  function release() {
    setHolding(false);
    if (accum >= HOLD_TARGET) {
      setDone(true);
      setTimeout(() => onFinish(true), 700);
    }
  }

  const holdPct = (accum / HOLD_TARGET) * 100;

  return (
    <div>
      <div className="rounded-xl border border-white/10 bg-panel-2/60 p-6 grid place-items-center min-h-[160px]">
        <motion.button
          onMouseDown={() => setHolding(true)}
          onMouseUp={release}
          onMouseLeave={release}
          onTouchStart={() => setHolding(true)}
          onTouchEnd={release}
          animate={holding ? { scale: [1, 1.06, 1] } : { scale: 1 }}
          transition={{ duration: 0.4, repeat: holding ? Infinity : 0 }}
          className="text-6xl select-none cursor-pointer"
        >
          🍪
        </motion.button>
      </div>
      <div className="mt-3 space-y-2">
        <div>
          <div className="flex items-center justify-between text-[11px] text-muted mb-1">
            <span>hold progress</span>
            <span>{Math.round(holdPct)}%</span>
          </div>
          <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
            <div className="h-full bg-success" style={{ width: `${holdPct}%` }} />
          </div>
        </div>
        <div>
          <div className="flex items-center justify-between text-[11px] text-muted mb-1">
            <span>coworker proximity</span>
            <span>{Math.round((proximity / SPOT_LIMIT) * 100)}%</span>
          </div>
          <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
            <div
              className="h-full"
              style={{
                width: `${(proximity / SPOT_LIMIT) * 100}%`,
                background: "linear-gradient(90deg, hsl(150 70% 55%), hsl(0 80% 65%))",
              }}
            />
          </div>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between text-[11px] text-muted">
        <span>hold to commit. release before they spot you.</span>
        <Button size="sm" variant="ghost" onClick={() => onFinish(false)}>back away</Button>
      </div>
    </div>
  );
}
