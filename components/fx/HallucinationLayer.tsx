"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useGame } from "@/lib/game/store";
import { burnout } from "@/lib/game/stats";

const GHOSTS = ["👁", "🟥", "🐈", "🐀", "🦴", "🦷", "🩸"];

interface Ghost {
  id: number;
  emoji: string;
  left: number;
  top: number;
  delay: number;
}

export function HallucinationLayer() {
  const stats = useGame((s) => s.stats);
  const bo = burnout(stats);
  const [ghosts, setGhosts] = useState<Ghost[]>([]);

  useEffect(() => {
    if (bo < 75) {
      setGhosts([]);
      return;
    }
    const id = setInterval(() => {
      setGhosts((cur) => {
        const next: Ghost = {
          id: Date.now() + Math.random(),
          emoji: GHOSTS[Math.floor(Math.random() * GHOSTS.length)]!,
          left: Math.random() * 90,
          top: 20 + Math.random() * 60,
          delay: Math.random() * 1.5,
        };
        return [...cur.slice(-4), next];
      });
    }, 1600);
    return () => clearInterval(id);
  }, [bo]);

  if (bo < 75) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[58]">
      {ghosts.map((g) => (
        <motion.span
          key={g.id}
          initial={{ opacity: 0, y: 20, scale: 0.6 }}
          animate={{ opacity: [0, 0.55, 0], y: -40, scale: 1.2 }}
          transition={{ duration: 3.4, delay: g.delay, ease: "easeOut" }}
          className="absolute text-3xl select-none"
          style={{ left: `${g.left}%`, top: `${g.top}%` }}
        >
          {g.emoji}
        </motion.span>
      ))}
      {bo >= 90 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.4, 0] }}
          transition={{ duration: 1.2, repeat: Infinity, repeatDelay: 4 }}
          className="absolute right-12 top-12 text-6xl select-none"
        >
          👁
        </motion.div>
      )}
    </div>
  );
}
