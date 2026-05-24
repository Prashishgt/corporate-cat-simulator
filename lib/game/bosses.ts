import type { StatKey } from "./stats";
import type { AbilityId } from "./boss-abilities";

export type BossId =
  | "mike"
  | "karen"
  | "ceo"
  | "agile-evangelist"
  | "productivity-consultant";

export interface BossDef {
  id: BossId;
  name: string;
  title: string;
  emoji: string;
  hp: number;
  intro: string;
  defeatLine: string;
  /** Multiplies passive drift while active. */
  driftMul: Partial<Record<StatKey, number>>;
  /** Abilities this boss can use, with cadence. */
  abilities: AbilityId[];
  /** ms between ability uses. */
  abilityCooldownMs: number;
  /** Bonus damage per action id (player action → bonus HP damage). */
  weakTo?: Record<string, number>;
  /** Reward on defeat. */
  reward: { salary: number; careerXP: number; cosmetic?: string };
}

export const BOSSES: Record<BossId, BossDef> = {
  mike: {
    id: "mike",
    name: "Micromanagement Mike",
    title: "Director of Asking Where You Are",
    emoji: "👨‍💼",
    hp: 60,
    intro: "Mike: 'just doing a quick lap. wanted to check in. any updates?'",
    defeatLine: "Mike: 'okay great. great. great. okay.'",
    driftMul: { stress: 1.5 },
    abilities: ["quick-call", "lets-circle-back", "add-to-okrs"],
    abilityCooldownMs: 14000,
    weakTo: { "pretend-work": 10, "ignore-slack": 6 },
    reward: { salary: 4000, careerXP: 25, cosmetic: "tiny-tie" },
  },
  karen: {
    id: "karen",
    name: "HR Karen",
    title: "Senior People Person of Concern",
    emoji: "🧑‍💼",
    hp: 75,
    intro: "Karen: 'do you have 15 minutes? it's a low-stakes conversation.' (it is not)",
    defeatLine: "Karen: 'we'll, uh, follow up on this offline.' (she will not)",
    driftMul: { stress: 1.8, corporateLoyalty: 1.4 },
    abilities: ["wellness-mandate", "vibes-check", "lets-circle-back"],
    abilityCooldownMs: 16000,
    weakTo: { "standup-zero": 8, "pretend-work": 6 },
    reward: { salary: 6000, careerXP: 35, cosmetic: "wellness-pin" },
  },
  ceo: {
    id: "ceo",
    name: "The CEO",
    title: "Visionary. Founder. Mostly On a Boat.",
    emoji: "🦸",
    hp: 100,
    intro: "CEO: 'we're a family here. now then.' (puts up a slide titled GRIT)",
    defeatLine: "CEO: 'i'll need to think about that. let's take it offline.'",
    driftMul: { sleepiness: 1.6, stress: 1.3 },
    abilities: ["mandatory-fun", "vision-rant", "add-to-okrs"],
    abilityCooldownMs: 18000,
    weakTo: { "meow-manager": 12 },
    reward: { salary: 12000, careerXP: 60, cosmetic: "crown" },
  },
  "agile-evangelist": {
    id: "agile-evangelist",
    name: "The Agile Evangelist",
    title: "Certified Scrumlord, Six Sigma Adjacent",
    emoji: "🧙",
    hp: 70,
    intro: "Evangelist: 'have you considered… being more agile? (smiles, holding sticky notes)'",
    defeatLine: "Evangelist: 'we'll retrospect on this.' (puts sticky note on you)",
    driftMul: { zoomies: 1.4, sleepiness: 1.4 },
    abilities: ["sprint-replanning", "vibes-check", "quick-call"],
    abilityCooldownMs: 15000,
    weakTo: { "sit-on-laptop": 9 },
    reward: { salary: 5000, careerXP: 30, cosmetic: "sticky-note-hat" },
  },
  "productivity-consultant": {
    id: "productivity-consultant",
    name: "Productivity Consultant",
    title: "$2,400/hour. Has a Substack.",
    emoji: "📊",
    hp: 65,
    intro: "Consultant: 'I've audited your workflow. (pulls out 47-slide deck.)'",
    defeatLine: "Consultant: 'send-invoice.exe has crashed.'",
    driftMul: { stress: 1.3, orangeCatIntelligence: 1.2 },
    abilities: ["audit-call", "add-to-okrs", "vision-rant"],
    abilityCooldownMs: 13000,
    weakTo: { "knock-coffee": 12, "cause-outage": 15 },
    reward: { salary: 7500, careerXP: 40, cosmetic: "monocle" },
  },
};

export const BOSS_LIST = Object.values(BOSSES);
