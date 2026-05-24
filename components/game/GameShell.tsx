"use client";
import { useEffect } from "react";
import { toast } from "sonner";
import { useGame } from "@/lib/game/store";
import { useGameLoop } from "@/hooks/useGameLoop";
import { useKeyboardShortcuts } from "@/hooks/useKeyboardShortcuts";

import { PersonalityPicker } from "./PersonalityPicker";
import { EventPopup } from "./EventPopup";
import { Desktop } from "@/components/os/Desktop";
import { SanityFilter } from "@/components/fx/SanityFilter";
import { HallucinationLayer } from "@/components/fx/HallucinationLayer";
import { BossOverlay } from "./BossOverlay";
import { DisasterBanner } from "./DisasterBanner";
import { GossipTicker } from "./GossipTicker";
import { BraincellOverlay } from "./BraincellOverlay";
import { MinigameHost } from "./MinigameHost";
import { EndingSequence } from "./EndingSequence";

export function GameShell() {
  const hydrated = useGame((s) => s.hydrated);
  const started = useGame((s) => s.started);
  const gameOver = useGame((s) => s.gameOver);

  useEffect(() => {
    useGame.getState().setHydrated();
  }, []);

  useGameLoop(1000);
  useKeyboardShortcuts();

  // Achievement + cosmetic toasts
  useEffect(() => {
    function onAch(e: Event) {
      const d = (e as CustomEvent).detail as {
        emoji: string;
        title: string;
        description: string;
      };
      toast.custom(() => (
        <div className="panel px-3 py-2.5 min-w-[280px] !bg-panel/95 flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-lg border border-accent/40 bg-accent/10 text-xl shadow-glow-soft">
            {d.emoji}
          </div>
          <div className="leading-tight">
            <div className="text-[10px] uppercase tracking-wider text-accent font-mono">Achievement</div>
            <div className="text-sm font-medium">{d.title}</div>
            <div className="text-[11px] text-muted">{d.description}</div>
          </div>
        </div>
      ), { duration: 4500 });
    }
    function onCos(e: Event) {
      const d = (e as CustomEvent).detail as { emoji: string; name: string };
      toast.custom(() => (
        <div className="panel px-3 py-2.5 min-w-[260px] !bg-panel/95 flex items-center gap-3">
          <div className="grid h-9 w-9 place-items-center rounded-lg border border-accent-2/40 bg-accent-2/10 text-lg">
            {d.emoji}
          </div>
          <div className="leading-tight">
            <div className="text-[10px] uppercase tracking-wider text-accent-2 font-mono">Cosmetic</div>
            <div className="text-sm">{d.name}</div>
          </div>
        </div>
      ), { duration: 3500 });
    }
    window.addEventListener("cc:achievement", onAch);
    window.addEventListener("cc:cosmetic", onCos);
    return () => {
      window.removeEventListener("cc:achievement", onAch);
      window.removeEventListener("cc:cosmetic", onCos);
    };
  }, []);

  if (!hydrated) {
    return (
      <div className="min-h-screen grid place-items-center text-muted text-sm font-mono">
        loading the office…
      </div>
    );
  }

  if (!started) {
    return <PersonalityPicker />;
  }

  return (
    <>
      <Desktop />
      <BossOverlay />
      <DisasterBanner />
      <GossipTicker />
      <BraincellOverlay />
      <SanityFilter />
      <HallucinationLayer />
      <EventPopup />
      <MinigameHost />
      {gameOver && <EndingSequence />}
    </>
  );
}
