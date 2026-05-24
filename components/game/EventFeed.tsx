"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useGame } from "@/lib/game/store";
import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";

export function EventFeed() {
  const feed = useGame((s) => s.feed);
  return (
    <div className="panel-pad">
      <div className="flex items-center justify-between mb-2">
        <span className="label">Live Feed</span>
        <span className="chip text-[10px]">
          <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse" /> recording
        </span>
      </div>
      <ScrollArea className="h-[180px] pr-2">
        <ul className="space-y-1.5">
          <AnimatePresence initial={false}>
            {feed.slice(0, 14).map((item) => (
              <motion.li
                key={item.id}
                initial={{ opacity: 0, x: -10, height: 0 }}
                animate={{ opacity: 1, x: 0, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ type: "spring", stiffness: 320, damping: 30 }}
                className={cn(
                  "flex items-start gap-2 rounded-lg border border-white/5 bg-white/[0.02] px-2.5 py-1.5 text-[12.5px] leading-snug",
                  item.tone === "good" && "border-success/20 bg-success/5",
                  item.tone === "bad" && "border-danger/20 bg-danger/5",
                  item.tone === "chaos" && "border-accent/30 bg-accent/5"
                )}
              >
                <span className="text-base leading-none">{item.emoji}</span>
                <span className="flex-1 text-pretty">{item.text}</span>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </ScrollArea>
    </div>
  );
}
