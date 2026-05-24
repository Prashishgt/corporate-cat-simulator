"use client";
import { useGame } from "@/lib/game/store";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { STAT_META, type StatKey } from "@/lib/game/stats";
import { cn } from "@/lib/utils";

export function EventPopup() {
  const ev = useGame((s) => s.pendingEvent);
  const resolve = useGame((s) => s.resolveEvent);

  return (
    <Dialog open={!!ev} onOpenChange={() => { /* choices required */ }}>
      <DialogContent hideClose className="max-w-md">
        {ev && (
          <>
            <DialogHeader>
              <div className="text-4xl mb-2">{ev.emoji}</div>
              <DialogTitle className="gradient-text text-xl">{ev.title}</DialogTitle>
              <DialogDescription className="text-pretty">{ev.message}</DialogDescription>
            </DialogHeader>
            <div className="mt-3 flex flex-col gap-2">
              {ev.choices?.map((c, i) => (
                <Button
                  key={i}
                  variant="outline"
                  className="justify-start h-auto py-3 text-left whitespace-normal"
                  onClick={() => resolve(c)}
                >
                  <span className="text-lg mr-1">{c.emoji ?? "▸"}</span>
                  <span className="flex-1">
                    <div className="text-sm">{c.label}</div>
                    {c.deltas && (
                      <div className="mt-1 flex flex-wrap gap-1">
                        {Object.entries(c.deltas).map(([k, v]) => {
                          const meta = STAT_META[k as StatKey];
                          const pos = (v ?? 0) > 0;
                          return (
                            <span
                              key={k}
                              className={cn(
                                "rounded px-1.5 py-0.5 text-[10px] font-mono",
                                pos ? "bg-danger/15 text-danger" : "bg-success/15 text-success"
                              )}
                            >
                              {meta.emoji} {pos ? "+" : ""}{v}
                            </span>
                          );
                        })}
                      </div>
                    )}
                  </span>
                </Button>
              ))}
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
