"use client";
import { AnimatePresence, motion } from "framer-motion";
import { Hash, AtSign } from "lucide-react";
import { useGame } from "@/lib/game/store";
import { ScrollArea } from "@/components/ui/scroll-area";
import { corruptText } from "@/lib/fx/corruptText";
import { burnout } from "@/lib/game/stats";

function timeAgo(ts: number) {
  const s = Math.max(1, Math.floor((Date.now() - ts) / 1000));
  if (s < 60) return `${s}s`;
  if (s < 3600) return `${Math.floor(s / 60)}m`;
  return `${Math.floor(s / 3600)}h`;
}

export function SlackPanel() {
  const feed = useGame((s) => s.slackFeed);
  const stats = useGame((s) => s.stats);
  const bo = burnout(stats);
  const unread = feed.filter((m) => m.user !== "you").length;

  return (
    <div className="panel-pad flex flex-col h-full">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="grid h-7 w-7 place-items-center rounded-md bg-gradient-to-br from-fuchsia-500 to-purple-600 text-white font-bold text-xs">
            #
          </div>
          <div className="leading-tight">
            <div className="text-sm font-medium">slack-corp</div>
            <div className="text-[10px] text-muted font-mono">
              {unread > 0 ? `${unread} unread` : "all caught up (lie)"}
            </div>
          </div>
        </div>
        <span className="chip text-[10px]">DND off</span>
      </div>

      <ScrollArea className="flex-1 -mx-1 pr-1">
        <ul className="space-y-2 px-1">
          <AnimatePresence initial={false}>
            {feed.slice(0, 18).map((m) => (
              <motion.li
                key={m.id}
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="rounded-lg border border-white/5 bg-white/[0.02] p-2"
              >
                <div className="flex items-center gap-2">
                  <span className="text-base leading-none">{m.avatar}</span>
                  <span className="text-xs font-medium truncate">{m.user}</span>
                  <span className="ml-auto inline-flex items-center gap-0.5 text-[10px] text-muted font-mono">
                    {m.channel.startsWith("#") ? (
                      <Hash className="h-3 w-3" />
                    ) : (
                      <AtSign className="h-3 w-3" />
                    )}
                    {m.channel.replace(/^#/, "")}
                    <span className="mx-1">·</span>
                    {timeAgo(m.ts)}
                  </span>
                </div>
                <div className="mt-1 text-[12.5px] text-ink/90 break-words">{corruptText(m.text, bo)}</div>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </ScrollArea>
    </div>
  );
}
