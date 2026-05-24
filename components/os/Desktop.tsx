"use client";
import { useEffect } from "react";
import { useWM } from "@/lib/wm/store";
import { useGame } from "@/lib/game/store";
import { Wallpaper } from "./Wallpaper";
import { DesktopIcons } from "./DesktopIcons";
import { WindowLayer } from "./WindowLayer";
import { Taskbar } from "./Taskbar";
import { CursorOverlay } from "./CursorOverlay";
import { Button } from "@/components/ui/button";

export function Desktop() {
  const open = useWM((s) => s.open);
  const windows = useWM((s) => s.windows);
  const corruption = useGame((s) => s.desktopCorruption);
  const clearCorruption = useGame((s) => s.clearDesktopCorruption);

  // First-load: open a couple of essential apps so the player isn't staring at empty desktop
  useEffect(() => {
    if (Object.keys(windows).length === 0) {
      open("stats", { title: "Vital Stats — Workday™", icon: "📊", bounds: { w: 320, h: 540, x: typeof window !== "undefined" ? window.innerWidth - 340 : 1100, y: 50 }, singleton: true });
      open("actions", { title: "Cat Actions", icon: "🐾", bounds: { w: 460, h: 360, x: 420, y: 110 }, singleton: true });
      open("feed", { title: "Live Feed", icon: "📰", bounds: { w: 420, h: 280, x: 80, y: 380 }, singleton: true });
      open("slack", { title: "Slack — slack-corp", icon: "💬", bounds: { w: 320, h: 420, x: 100, y: 60 }, singleton: true });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden">
      <Wallpaper />
      <DesktopIcons />
      <WindowLayer />
      <Taskbar />
      <CursorOverlay />
      {corruption?.kind === "fake-alert" && (
        <div className="fixed inset-0 z-[80] grid place-items-center bg-black/30">
          <div className="panel p-5 max-w-sm text-center">
            <div className="text-3xl mb-2">⚠️</div>
            <div className="font-medium text-sm">Windows Cat 11 has stopped responding</div>
            <p className="mt-1 text-xs text-muted">A program is not responding. Do you want to wait for it to respond, or restart the program?</p>
            <div className="mt-3 flex gap-2 justify-center">
              <Button size="sm" variant="outline" onClick={clearCorruption}>Wait</Button>
              <Button size="sm" onClick={clearCorruption}>Restart Program</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
