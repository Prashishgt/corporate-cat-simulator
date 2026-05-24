import { pick } from "../utils";

const TYPO_RULES: [RegExp, string][] = [
  [/in/g, "ni"],
  [/the/g, "teh"],
  [/ing/g, "nig"],
  [/oo/g, "oo0"],
  [/at/g, "ta"],
  [/er/g, "re"],
];

const WASTED_FLAVOR = [
  "you forgot what you were doing halfway through.",
  "you got distracted by a sunbeam.",
  "your paw missed the trackpad.",
  "you saw a bug on the wall. (it was lint.)",
  "you committed to it then immediately panicked.",
  "you tripped over your own tail. extremely on brand.",
];

const SHUFFLE_FLAVOR = [
  "wait what does 3 do",
  "the keys move when you blink",
  "you're certain '2' used to be different",
  "the keyboard has betrayed you, personally",
];

const BRAINCELL_ARRIVED_LINES = [
  "for thirty seconds, you understand kubernetes.",
  "you can suddenly read Rust error messages.",
  "you opened the right Notion doc on the first try.",
  "a thought enters. it's a good one.",
];

const BRAINCELL_LOST_LINES = [
  "it's gone again. it was nice while it lasted.",
  "you forget what you were even thinking about.",
  "the braincell departs. it has other meetings.",
];

export function brainTypo(label: string, chance = 0.18): string {
  if (Math.random() > chance) return label;
  let out = label;
  for (const [re, rep] of TYPO_RULES) {
    if (Math.random() < 0.45) out = out.replace(re, rep);
  }
  return out;
}

export function maybeFakeFail(): { failed: boolean; flavor?: string } {
  if (Math.random() < 0.13) {
    return { failed: true, flavor: pick(WASTED_FLAVOR) };
  }
  return { failed: false };
}

const HOTKEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];

export function shuffleHotkeys(): Record<string, string> {
  const shuffled = [...HOTKEYS];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j]!, shuffled[i]!];
  }
  const map: Record<string, string> = {};
  HOTKEYS.forEach((k, i) => (map[k] = shuffled[i]!));
  return map;
}

export function pickShuffleFlavor() {
  return pick(SHUFFLE_FLAVOR);
}

export function pickBraincellArrivedLine() {
  return pick(BRAINCELL_ARRIVED_LINES);
}

export function pickBraincellLostLine() {
  return pick(BRAINCELL_LOST_LINES);
}
