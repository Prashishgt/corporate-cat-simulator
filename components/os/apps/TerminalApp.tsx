"use client";
import { useEffect, useRef, useState } from "react";
import { runCommand, type TerminalLine } from "@/lib/os/terminal";
import { useGame } from "@/lib/game/store";
import { pickExistentialLine } from "@/lib/fx/corruptText";
import { burnout } from "@/lib/game/stats";
import { cn } from "@/lib/utils";

const PROMPT = "cat@corp:~$";

export function TerminalApp() {
  const takeAction = useGame((s) => s.takeAction);
  const fireRandomEvent = useGame((s) => s.fireRandomEvent);
  const stats = useGame((s) => s.stats);
  const bo = burnout(stats);

  const [lines, setLines] = useState<TerminalLine[]>([
    { who: "system", text: "Cat Terminal v0.4 (cursed)" },
    { who: "system", text: "type 'help' to begin. or don't." },
  ]);
  const [input, setInput] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [lines]);

  // existential dread at high burnout
  useEffect(() => {
    if (bo < 80) return;
    const id = setInterval(() => {
      setLines((ls) => [...ls, { who: "ghost" as const, text: pickExistentialLine() }].slice(-80));
    }, 6500);
    return () => clearInterval(id);
  }, [bo]);

  function submit() {
    const cmd = input;
    const out = runCommand(cmd, {
      takeAction,
      triggerEvent: fireRandomEvent,
      pushFeed: () => {},
    });
    setLines((ls) => [...ls, { who: "user" as const, text: `${PROMPT} ${cmd}` }, ...out].slice(-80));
    setInput("");
  }

  return (
    <div className="h-full flex flex-col bg-[#0a0d12]">
      <div
        className="flex-1 min-h-0 overflow-y-auto p-2 font-mono text-[11.5px] leading-[1.5] scanlines"
        onClick={() => (document.getElementById("term-input") as HTMLInputElement | null)?.focus()}
      >
        {lines.map((l, i) => (
          <div
            key={i}
            className={cn(
              l.who === "user" && "text-ink",
              l.who === "system" && "text-green-300/85",
              l.who === "error" && "text-red-400/85",
              l.who === "ghost" && "text-fuchsia-300/70 italic"
            )}
          >
            {l.text}
          </div>
        ))}
        <div ref={endRef} />
      </div>
      <div className="flex items-center gap-2 border-t border-white/5 px-2 py-1.5 font-mono text-[11.5px]">
        <span className="text-green-300/85">{PROMPT}</span>
        <input
          id="term-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") submit();
          }}
          autoFocus
          spellCheck={false}
          className="flex-1 bg-transparent outline-none text-ink"
        />
      </div>
    </div>
  );
}
