"use client";
import { motion } from "framer-motion";
import { APPS } from "@/lib/wm/apps";
import { useWM } from "@/lib/wm/store";
import { useGame } from "@/lib/game/store";
import { cn } from "@/lib/utils";

export function DesktopIcons() {
  const open = useWM((s) => s.open);
  const corruption = useGame((s) => s.desktopCorruption);
  const icons = APPS.filter((a) => a.onDesktop);

  return (
    <div className="absolute left-2 top-2 grid grid-cols-1 gap-1.5 p-2">
      {icons.map((a, i) => {
        const glitched = corruption?.kind === "icon-glitch" && i % 3 === 0;
        return (
          <motion.button
            key={a.id}
            whileHover={{ scale: 1.04 }}
            onDoubleClick={() => open(a.id, { title: a.title, icon: a.icon, bounds: a.defaultBounds, singleton: a.singleton })}
            onClick={() => open(a.id, { title: a.title, icon: a.icon, bounds: a.defaultBounds, singleton: a.singleton })}
            className={cn(
              "group flex flex-col items-center gap-0.5 w-16 px-1 py-1.5 rounded-md text-center select-none",
              "hover:bg-white/10 focus:bg-white/15 focus:outline-none"
            )}
            title={a.title}
          >
            <span className={cn("text-2xl leading-none", glitched && "blur-sm")}>
              {glitched ? "⬛" : a.icon}
            </span>
            <span className="text-[10px] text-ink/85 group-hover:text-ink truncate w-full">
              {a.id === "confidential" ? "CONFIDENTIAL.docx" : a.title.split(" — ")[0]}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}
