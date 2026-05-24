"use client";
import { useEffect } from "react";
import { ACTIONS } from "@/lib/game/actions";
import { useGame } from "@/lib/game/store";
import { useWM } from "@/lib/wm/store";

export function useKeyboardShortcuts() {
  const takeAction = useGame((s) => s.takeAction);
  const dismissEvent = useGame((s) => s.dismissEvent);
  const pendingEvent = useGame((s) => s.pendingEvent);
  const shuffled = useGame((s) => s.shuffledHotkeys);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const t = e.target as HTMLElement | null;
      if (
        t &&
        (t.tagName === "INPUT" ||
          t.tagName === "TEXTAREA" ||
          t.isContentEditable)
      )
        return;

      if (e.key === "Escape" && pendingEvent && !pendingEvent.choices) {
        dismissEvent();
        return;
      }

      // Toggle start menu with Meta/Win
      if (e.key === "Meta" || e.key === "OS") {
        e.preventDefault();
        useWM.getState().setStartOpen(!useWM.getState().startOpen);
        return;
      }

      // Resolve shuffled key: the key pressed has been remapped → action lookup uses the value
      const mapped = shuffled ? shuffled[e.key] ?? e.key : e.key;
      const a = ACTIONS.find((x) => x.hotkey === mapped);
      if (a) {
        e.preventDefault();
        takeAction(a.id);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [takeAction, dismissEvent, pendingEvent, shuffled]);
}
