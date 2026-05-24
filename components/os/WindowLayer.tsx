"use client";
import { AnimatePresence } from "framer-motion";
import { useWM } from "@/lib/wm/store";
import { APPS_BY_ID } from "@/lib/wm/apps";
import { Window } from "./Window";

export function WindowLayer() {
  const windows = useWM((s) => s.windows);
  const arr = Object.values(windows).sort((a, b) => a.z - b.z);
  return (
    <div className="absolute inset-0 pointer-events-none">
      <div className="absolute inset-0 [&>*]:pointer-events-auto">
        <AnimatePresence>
          {arr.map((w) => {
            const app = APPS_BY_ID[w.appId];
            if (!app) return null;
            return (
              <Window key={w.id} state={w}>
                {app.render()}
              </Window>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
