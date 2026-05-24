"use client";
import { Mail, Star } from "lucide-react";
import { useGame } from "@/lib/game/store";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

export function EmailPanel() {
  const emails = useGame((s) => s.emails);
  const unread = emails.filter((e) => e.unread).length;
  return (
    <div className="panel-pad flex flex-col h-full">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Mail className="h-4 w-4 text-accent" />
          <div className="text-sm font-medium">Inbox</div>
        </div>
        <span className="chip text-[10px]">{unread} unread</span>
      </div>
      <ScrollArea className="flex-1 -mx-1 pr-1">
        <ul className="space-y-1.5 px-1">
          {emails.slice(0, 12).map((e, i) => (
            <li
              key={i}
              className={cn(
                "rounded-lg border border-white/5 bg-white/[0.02] px-2 py-1.5",
                e.unread && "border-accent/20 bg-accent/[0.04]"
              )}
            >
              <div className="flex items-center gap-2 text-[11px] text-muted">
                <span className="truncate">{e.from}</span>
                {e.starred && <Star className="h-3 w-3 text-warn fill-warn" />}
                <span className="ml-auto font-mono">
                  {e.unread ? "•" : " "}
                </span>
              </div>
              <div className="truncate text-[12.5px] font-medium text-ink/90">
                {e.subject}
              </div>
              <div className="truncate text-[11px] text-muted">{e.preview}</div>
            </li>
          ))}
        </ul>
      </ScrollArea>
    </div>
  );
}
