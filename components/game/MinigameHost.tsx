"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useGame } from "@/lib/game/store";
import { MINIGAMES, type MinigameId } from "@/lib/game/minigames";
import { StandupSurvival } from "./minigames/StandupSurvival";
import { ReconnectProd } from "./minigames/ReconnectProd";
import { AvoidEyeContact } from "./minigames/AvoidEyeContact";
import { TypingSpeed } from "./minigames/TypingSpeed";
import { SnackTheft } from "./minigames/SnackTheft";

export function MinigameHost() {
  const mg = useGame((s) => s.activeMinigame);
  const finish = useGame((s) => s.finishMinigame);

  return (
    <AnimatePresence>
      {mg && (
        <div className="fixed inset-0 z-[80] grid place-items-center bg-black/70 backdrop-blur-sm p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ type: "spring", stiffness: 280, damping: 24 }}
            className="panel max-w-lg w-full p-5"
          >
            <Header id={mg.id} />
            <div className="mt-3">
              <MinigameBody id={mg.id} onFinish={(won) => finish({ won })} />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function Header({ id }: { id: MinigameId }) {
  const def = MINIGAMES[id];
  return (
    <div className="flex items-start gap-3">
      <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-accent/30 to-accent-2/20 text-2xl shadow-glow-soft">
        {def.emoji}
      </div>
      <div className="leading-tight">
        <div className="text-[10px] uppercase tracking-wider text-accent font-mono">Minigame</div>
        <div className="text-base font-semibold">{def.title}</div>
        <div className="text-[12px] text-muted text-pretty mt-0.5">{def.blurb}</div>
      </div>
    </div>
  );
}

function MinigameBody({ id, onFinish }: { id: MinigameId; onFinish: (won: boolean) => void }) {
  switch (id) {
    case "standup-survival":
      return <StandupSurvival onFinish={onFinish} />;
    case "reconnect-prod":
      return <ReconnectProd onFinish={onFinish} />;
    case "avoid-eye-contact":
      return <AvoidEyeContact onFinish={onFinish} />;
    case "typing-speed":
      return <TypingSpeed onFinish={onFinish} />;
    case "snack-theft":
      return <SnackTheft onFinish={onFinish} />;
  }
}
