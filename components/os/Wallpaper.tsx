"use client";
import { motion } from "framer-motion";
import { CatAvatar } from "@/components/game/CatAvatar";

export function Wallpaper() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Gradient + grid */}
      <div className="absolute inset-0 grid-bg opacity-50" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(1100px 700px at 20% 20%, hsl(var(--accent) / 0.10), transparent 60%), radial-gradient(900px 500px at 80% 80%, hsl(var(--accent-2) / 0.10), transparent 60%)",
        }}
      />

      {/* Watermark */}
      <div className="absolute right-6 top-4 text-[10px] font-mono uppercase tracking-[0.25em] text-muted/60 select-none">
        Property of Acme Corp · Workstation #04
      </div>

      {/* Sticky note */}
      <div className="absolute left-8 top-12 -rotate-6 rounded-sm bg-yellow-200/90 px-2 py-1 text-[10px] font-mono text-black shadow-md select-none">
        DO NOT FEED
        <br />
        THE CAT
      </div>

      {/* Cat backdrop — sits on a faux desk shape, centered-ish */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none pointer-events-none">
        <motion.div
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
          className="opacity-90"
        >
          <CatAvatar />
        </motion.div>
        <div className="mt-2 h-2 w-44 mx-auto rounded-full bg-black/60 blur-md" />
      </div>

      {/* Floating sparkles */}
      {[...Array(6)].map((_, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.6, 0], y: [0, -20] }}
          transition={{
            duration: 6 + i,
            repeat: Infinity,
            delay: i * 1.5,
            ease: "easeInOut",
          }}
          className="absolute text-xs select-none"
          style={{
            left: `${10 + i * 13}%`,
            top: `${30 + (i % 3) * 18}%`,
          }}
        >
          ✦
        </motion.span>
      ))}
    </div>
  );
}
