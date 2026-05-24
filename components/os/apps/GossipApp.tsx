"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useGame } from "@/lib/game/store";

export function GossipApp() {
  const gossip = useGame((s) => s.gossipFeed);
  const deny = useGame((s) => s.denyGossip);
  const suspicion = useGame((s) => s.suspicion);

  return (
    <div className="h-full flex flex-col">
      <div className="px-3 py-2 border-b border-white/5">
        <div className="flex items-center justify-between text-xs mb-1">
          <span className="font-medium">Rumor Mill</span>
          <span className="font-mono text-[11px]">suspicion: {suspicion}</span>
        </div>
        <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
          <motion.div
            animate={{ width: `${suspicion}%` }}
            transition={{ type: "spring", stiffness: 120, damping: 22 }}
            className="h-full rounded-full"
            style={{
              background:
                "linear-gradient(90deg, hsl(150 70% 55%), hsl(42 100% 62%) 60%, hsl(0 80% 65%))",
            }}
          />
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-2 space-y-1.5">
        <AnimatePresence initial={false}>
          {gossip.length === 0 ? (
            <div className="text-center text-muted text-xs italic mt-6">
              no rumors yet. you are dangerously normal.
            </div>
          ) : (
            gossip.map((g) => (
              <motion.div
                key={g.id}
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: 30 }}
                className="rounded-lg border border-white/5 bg-white/[0.02] p-2 text-[12px] flex items-start gap-2"
              >
                <span className="text-base leading-none">🗣️</span>
                <div className="flex-1">
                  <div className="text-pretty">{g.text}</div>
                  <div className="mt-1 flex gap-1.5 text-[10px] font-mono">
                    <span className="chip">+{g.suspicion} suspicion</span>
                    <span className="chip">{g.loyalty} loyalty</span>
                  </div>
                </div>
                <button
                  onClick={() => deny(g.id)}
                  className="text-[10px] rounded-md border border-white/10 px-2 py-0.5 hover:bg-white/10"
                  title="-suspicion, +stress"
                >
                  DENY
                </button>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
