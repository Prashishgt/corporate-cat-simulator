"use client";
import { motion } from "framer-motion";
import { LogOut, RotateCcw } from "lucide-react";
import { APPS } from "@/lib/wm/apps";
import { useWM } from "@/lib/wm/store";
import { useGame } from "@/lib/game/store";
import { PERSONALITY_BY_ID } from "@/lib/game/personalities";
import { CAREERS } from "@/lib/game/careers";

export function StartMenu({ onClose }: { onClose: () => void }) {
  const open = useWM((s) => s.open);
  const newRun = useGame((s) => s.newRun);
  const voluntaryLogoff = useGame((s) => s.voluntaryLogoff);
  const personalityId = useGame((s) => s.personalityId);
  const careerId = useGame((s) => s.careerId);
  const p = personalityId ? PERSONALITY_BY_ID[personalityId] : undefined;
  const c = CAREERS[careerId];

  return (
    <>
      <div className="fixed inset-0 z-40" onClick={onClose} />
      <motion.div
        initial={{ opacity: 0, y: 8, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0 }}
        transition={{ type: "spring", stiffness: 360, damping: 26 }}
        className="absolute bottom-14 left-2 z-50 w-[360px] panel p-4"
      >
        <div className="flex items-center gap-3 mb-3 pb-3 border-b border-white/5">
          <div className="grid h-10 w-10 place-items-center rounded-lg bg-gradient-to-br from-accent/30 to-accent-2/20 text-xl shadow-glow-soft">
            {p?.catEmoji ?? "🐈"}
          </div>
          <div className="leading-tight">
            <div className="text-sm font-medium">{p?.name ?? "Cat"}</div>
            <div className="text-[11px] text-muted">{c.emoji} {c.name}</div>
          </div>
        </div>

        <div className="label mb-2">All Apps</div>
        <div className="grid grid-cols-3 gap-1.5">
          {APPS.map((a) => (
            <button
              key={a.id}
              onClick={() => {
                open(a.id, { title: a.title, icon: a.icon, bounds: a.defaultBounds, singleton: a.singleton });
                onClose();
              }}
              className="flex flex-col items-center gap-1 rounded-md p-2 hover:bg-white/5"
              title={a.title}
            >
              <span className="text-xl">{a.icon}</span>
              <span className="text-[10px] text-ink/80 truncate w-full text-center">
                {a.title.split(" — ")[0]}
              </span>
            </button>
          ))}
        </div>

        <div className="mt-3 pt-3 border-t border-white/5 flex flex-col gap-1">
          <MenuRow
            icon={<RotateCcw className="h-3.5 w-3.5" />}
            label="New Run"
            sub="end this run, pick a new cat"
            onClick={() => {
              if (confirm("End this run and pick a new cat?")) {
                newRun();
                onClose();
              }
            }}
          />
          <MenuRow
            icon={<LogOut className="h-3.5 w-3.5" />}
            label="Log Off (Forever)"
            sub="walk out of the office. don't look back."
            danger
            onClick={() => {
              if (confirm("Log off, forever? This ends the run.")) {
                voluntaryLogoff();
                onClose();
              }
            }}
          />
        </div>
      </motion.div>
    </>
  );
}

function MenuRow({
  icon,
  label,
  sub,
  danger,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  sub: string;
  danger?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-3 rounded-md px-2 py-1.5 hover:bg-white/5 text-left"
    >
      <span className={danger ? "text-danger" : "text-accent"}>{icon}</span>
      <span className="leading-tight">
        <span className="block text-xs">{label}</span>
        <span className="block text-[10px] text-muted">{sub}</span>
      </span>
    </button>
  );
}
