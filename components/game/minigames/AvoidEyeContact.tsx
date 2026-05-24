"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

type Q = "tl" | "tr" | "bl" | "br";
const OPP: Record<Q, Q> = { tl: "br", tr: "bl", bl: "tr", br: "tl" };
const DURATION = 9000;
const EYE_INTERVAL = 900;

export function AvoidEyeContact({ onFinish }: { onFinish: (won: boolean) => void }) {
  const [eye, setEye] = useState<Q>("tl");
  const [now, setNow] = useState(Date.now());
  const startRef = useRef(Date.now());
  const [strikes, setStrikes] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      const qs: Q[] = ["tl", "tr", "bl", "br"];
      setEye(qs[Math.floor(Math.random() * 4)]!);
    }, EYE_INTERVAL);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 100);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (done) return;
    if (now - startRef.current >= DURATION) {
      setDone(true);
      setTimeout(() => onFinish(true), 700);
    }
  }, [now, done, onFinish]);

  function clickQ(q: Q) {
    if (done) return;
    if (q === OPP[eye]) {
      // good — look away
    } else {
      const s = strikes + 1;
      setStrikes(s);
      if (s >= 3) {
        setDone(true);
        setTimeout(() => onFinish(false), 600);
      }
    }
  }

  const pct = Math.max(0, ((DURATION - (now - startRef.current)) / DURATION) * 100);

  return (
    <div>
      <div className="relative aspect-square w-full rounded-xl border border-white/10 bg-panel-2/60 overflow-hidden grid grid-cols-2 grid-rows-2">
        {(["tl", "tr", "bl", "br"] as Q[]).map((q) => (
          <button
            key={q}
            onClick={() => clickQ(q)}
            className="border border-white/5 hover:bg-white/[0.04] grid place-items-center"
          >
            <AnimatePresence>
              {eye === q && !done && (
                <motion.span
                  key={q + now}
                  initial={{ scale: 0.4, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 1.6, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="text-5xl"
                >
                  👁
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between text-[11px] text-muted">
        <span>click the OPPOSITE quadrant. 3 strikes and they walk over.</span>
        <span>strikes: {strikes}/3</span>
      </div>
      <div className="mt-2 h-1.5 rounded-full bg-white/5 overflow-hidden">
        <div className="h-full bg-success" style={{ width: `${pct}%` }} />
      </div>
      <div className="mt-2 text-right">
        <Button size="sm" variant="ghost" onClick={() => onFinish(false)}>forfeit</Button>
      </div>
    </div>
  );
}
