"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import { PERSONALITIES } from "@/lib/game/personalities";
import { useGame } from "@/lib/game/store";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function PersonalityPicker() {
  const startGame = useGame((s) => s.startGame);
  const [sel, setSel] = useState<string>(PERSONALITIES[0]!.id);

  return (
    <div className="relative mx-auto max-w-5xl px-4 py-10">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="text-center mb-8"
      >
        <div className="inline-flex items-center gap-2 chip text-[10px] mb-3">
          <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse" />
          v1.0 — pre-burnout
        </div>
        <h1 className="text-4xl md:text-6xl font-semibold tracking-tight gradient-text">
          Corporate Cat Simulator
        </h1>
        <p className="mt-3 text-muted text-pretty max-w-2xl mx-auto">
          You are a cat. You also have a 9-to-5. Survive Q3 without sending The Email,
          getting walked out by security, or eating a USB cable.
          Pick your fursona.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {PERSONALITIES.map((p) => {
          const active = sel === p.id;
          return (
            <motion.button
              key={p.id}
              whileHover={{ y: -3 }}
              onClick={() => setSel(p.id)}
              className={cn(
                "panel p-4 text-left transition relative overflow-hidden",
                active && "border-accent/40 shadow-glow"
              )}
              style={
                active
                  ? { boxShadow: `0 0 0 1px hsl(${p.accent} / 0.6), 0 20px 60px -20px hsl(${p.accent} / 0.5)` }
                  : undefined
              }
            >
              <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full opacity-20 blur-2xl"
                style={{ background: `hsl(${p.accent})` }} />
              <div className="text-5xl mb-2">{p.catEmoji}</div>
              <div className="font-medium">{p.name}</div>
              <div className="text-[11px] text-muted mt-0.5">{p.tagline}</div>
              <div className="text-[11px] mt-2 text-ink/80 leading-snug">{p.description}</div>
              <div className="mt-3 text-[10px] font-mono italic text-muted">"{p.signature}"</div>
            </motion.button>
          );
        })}
      </div>

      <div className="mt-8 flex items-center justify-center gap-3">
        <Button size="lg" onClick={() => startGame(sel)}>
          Clock in →
        </Button>
        <span className="text-[11px] text-muted font-mono">
          (autosaves. don't worry. no it doesn't sync to the cloud.)
        </span>
      </div>
    </div>
  );
}
