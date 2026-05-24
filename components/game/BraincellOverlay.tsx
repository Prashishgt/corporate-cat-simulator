"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useGame } from "@/lib/game/store";

export function BraincellOverlay() {
  const active = useGame((s) => s.braincellActive);
  return (
    <AnimatePresence>
      {active && (
        <>
          <motion.div
            key="halo"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.4, 0.7, 0.4] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2, repeat: Infinity }}
            className="pointer-events-none fixed inset-0 z-[57]"
            style={{
              background:
                "radial-gradient(600px 400px at 50% 45%, hsl(48 100% 70% / 0.25), transparent 60%)",
            }}
          />
          <motion.div
            key="banner"
            initial={{ y: -40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -40, opacity: 0 }}
            transition={{ type: "spring", stiffness: 240, damping: 22 }}
            className="fixed top-16 left-1/2 -translate-x-1/2 z-[70] px-4 py-2 rounded-2xl border border-warn/40 bg-warn/10 backdrop-blur-md text-warn font-mono text-xs uppercase tracking-[0.2em] shadow-[0_0_24px_2px_hsl(48_100%_60%/0.4)]"
          >
            ✨ THE BRAINCELL HAS ARRIVED ✨
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
