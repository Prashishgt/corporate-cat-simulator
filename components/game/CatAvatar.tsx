"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useGame } from "@/lib/game/store";
import { PERSONALITY_BY_ID } from "@/lib/game/personalities";
import { COSMETICS_BY_ID } from "@/lib/game/cosmetics";
import type { CatReaction } from "@/lib/game/actions";

const REACTION_BUBBLE: Record<CatReaction, string | null> = {
  idle: null,
  smug: "😼 hmph.",
  surprised: "!?!",
  unhinged: "BRRRRRRRR",
  sleepy: "zzz…",
  evil: "👁👄👁",
  loaf: "(loaf mode)",
};

export function CatAvatar() {
  const reaction = useGame((s) => s.reaction);
  const personalityId = useGame((s) => s.personalityId);
  const equipped = useGame((s) => s.cosmeticsEquipped);
  const p = personalityId ? PERSONALITY_BY_ID[personalityId] : undefined;
  const emoji = p?.catEmoji ?? "🐈";

  return (
    <div className="relative flex items-end justify-center">
      <AnimatePresence>
        {REACTION_BUBBLE[reaction] && (
          <motion.div
            key={reaction + Math.random()}
            initial={{ opacity: 0, y: 8, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ type: "spring", stiffness: 320, damping: 20 }}
            className="absolute -top-2 left-1/2 -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-xl border border-white/10 bg-panel-2/95 px-2.5 py-1 text-xs text-ink shadow-glow-soft font-mono"
          >
            {REACTION_BUBBLE[reaction]}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        animate={
          reaction === "unhinged"
            ? { y: [0, -2, 0, 2, 0], rotate: [-3, 3, -3, 3, 0], scale: [1, 1.05, 1] }
            : reaction === "sleepy" || reaction === "loaf"
            ? { y: [0, 0.5, 0], scale: [1, 1.01, 1] }
            : { y: [0, -3, 0] }
        }
        transition={
          reaction === "unhinged"
            ? { duration: 0.35, repeat: 3 }
            : { duration: 3.2, repeat: Infinity, ease: "easeInOut" }
        }
        className="relative text-[120px] leading-none select-none drop-shadow-[0_8px_18px_rgba(0,0,0,0.6)]"
        style={{
          filter: "drop-shadow(0 0 24px hsl(var(--accent) / 0.35))",
        }}
      >
        {emoji}
        {/* Cosmetic overlays */}
        {(Object.keys(equipped) as Array<keyof typeof equipped>).map((slot) => {
          const id = equipped[slot];
          if (!id) return null;
          const c = COSMETICS_BY_ID[id];
          if (!c) return null;
          const ox = c.offset?.x ?? 0;
          const oy = c.offset?.y ?? 0;
          const scale = c.offset?.scale ?? 0.5;
          return (
            <span
              key={slot}
              className="absolute pointer-events-none left-1/2 top-1/2 select-none"
              style={{
                transform: `translate(-50%, -50%) translate(${ox}px, ${oy}px) scale(${scale}) rotate(${c.offset?.rotate ?? 0}deg)`,
                lineHeight: 1,
                fontSize: "1em",
              }}
            >
              {c.emoji}
            </span>
          );
        })}
      </motion.div>
    </div>
  );
}
