export interface TerminalLine {
  who: "user" | "system" | "error" | "ghost";
  text: string;
}

export interface TerminalCommand {
  cmd: string;
  alias?: string[];
  desc: string;
  /** Returns lines to print. Can also push a side effect through onAction. */
  run: (args: string[], ctx: TerminalContext) => TerminalLine[];
}

export interface TerminalContext {
  takeAction: (actionId: string) => void;
  triggerEvent: () => void;
  pushFeed: (emoji: string, text: string) => void;
  startMinigame?: (id: string) => void;
}

export const COMMANDS: TerminalCommand[] = [
  {
    cmd: "help",
    desc: "list commands",
    run: () => [
      { who: "system", text: "available commands:" },
      ...COMMANDS.map((c) => ({ who: "system" as const, text: `  ${c.cmd.padEnd(14)} ${c.desc}` })),
    ],
  },
  {
    cmd: "meow",
    desc: "meow at the void",
    run: (_args, ctx) => {
      ctx.pushFeed("🗣️", "you meowed into the void. the void meowed back.");
      return [{ who: "ghost", text: "meow." }];
    },
  },
  {
    cmd: "sudo nap",
    alias: ["nap", "sudo-nap"],
    desc: "take a power nap",
    run: (_args, ctx) => {
      ctx.takeAction("sleep-meeting");
      return [{ who: "system", text: "[ok] napped. /dev/cat is now sleepy." }];
    },
  },
  {
    cmd: "cat /etc/feelings",
    alias: ["feelings"],
    desc: "read your own feelings",
    run: () => [
      { who: "system", text: "  fine.txt: yes" },
      { who: "system", text: "  tired.txt: chronically" },
      { who: "system", text: "  vibes.txt: cursed" },
      { who: "ghost", text: "  hidden.txt: 'i miss the yard.'" },
    ],
  },
  {
    cmd: "rm -rf prod",
    alias: ["rm-rf", "rmrf"],
    desc: "do not",
    run: (_args, ctx) => {
      ctx.takeAction("cause-outage");
      return [
        { who: "error", text: "WARN: rolling back" },
        { who: "error", text: "WARN: rollback failed" },
        { who: "error", text: "ERR: rollback rolled forward" },
        { who: "system", text: "prod is now: 🐈" },
      ];
    },
  },
  {
    cmd: "promotion",
    desc: "request a promotion",
    run: () => [
      { who: "error", text: "promotion: permission denied." },
      { who: "system", text: "(try harder. or don't. honestly same outcome.)" },
    ],
  },
  {
    cmd: "exit",
    desc: "you cannot",
    run: () => [
      { who: "error", text: "exit: cannot leave corporate. that is the joke." },
    ],
  },
];

export function runCommand(input: string, ctx: TerminalContext): TerminalLine[] {
  const trimmed = input.trim();
  if (!trimmed) return [];
  const lower = trimmed.toLowerCase();
  for (const c of COMMANDS) {
    if (c.cmd === lower || c.alias?.includes(lower)) {
      const args = trimmed.split(/\s+/).slice(1);
      return c.run(args, ctx);
    }
  }
  return [{ who: "error", text: `command not found: ${trimmed}. try 'help'.` }];
}
