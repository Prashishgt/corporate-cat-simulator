"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { useGame } from "@/lib/game/store";

export function GossipTicker() {
  const gossip = useGame((s) => s.gossipFeed);
  const [shown, setShown] = useState<string | null>(null);

  useEffect(() => {
    if (gossip.length === 0) return;
    const latest = gossip[0]!;
    setShown(latest.id);
    const t = setTimeout(() => setShown(null), 5800);
    return () => clearTimeout(t);
  }, [gossip]);

  const latest = gossip.find((g) => g.id === shown);
  return (
    <AnimatePresence>
      {latest && (
        <motion.div
          key={latest.id}
          initial={{ y: 60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 60, opacity: 0 }}
          transition={{ type: "spring", stiffness: 280, damping: 26 }}
          onClick={() => setShown(null)}
          className="fixed bottom-16 left-1/2 -translate-x-1/2 z-[60] panel px-3 py-2 max-w-[480px] cursor-pointer hover:bg-panel/95"
          style={{ boxShadow: "0 0 0 1px hsl(var(--accent-2) / 0.4), 0 14px 30px -10px hsl(var(--accent-2) / 0.5)" }}
        >
          <div className="flex items-start gap-2">
            <span className="text-lg leading-none">🗣️</span>
            <div className="flex-1">
              <div className="text-[10px] uppercase tracking-wider text-accent-2 font-mono">overheard</div>
              <div className="text-[12.5px] text-pretty">{latest.text}</div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
