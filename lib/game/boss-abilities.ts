import type { Stats } from "./stats";

export type AbilityId =
  | "quick-call"
  | "lets-circle-back"
  | "add-to-okrs"
  | "wellness-mandate"
  | "vibes-check"
  | "mandatory-fun"
  | "vision-rant"
  | "sprint-replanning"
  | "audit-call";

export interface AbilityDef {
  id: AbilityId;
  label: string;
  telegraph: string;
  /** How long the telegraph lasts before effect lands. */
  telegraphMs: number;
  /** Stat deltas applied when the ability resolves. */
  effect: Partial<Stats>;
  /** Optional minigame triggered when this ability lands. */
  minigame?: string;
}

export const ABILITIES: Record<AbilityId, AbilityDef> = {
  "quick-call": {
    id: "quick-call",
    label: "Quick Call",
    telegraph: "📞 incoming: 'just 5 minutes'",
    telegraphMs: 2200,
    effect: { stress: +14, sleepiness: +6, corporateLoyalty: +2 },
  },
  "lets-circle-back": {
    id: "lets-circle-back",
    label: "Let's Circle Back",
    telegraph: "🔁 circling… circling…",
    telegraphMs: 1800,
    effect: { stress: +8, sleepiness: +10 },
  },
  "add-to-okrs": {
    id: "add-to-okrs",
    label: "Adding This To Your OKRs",
    telegraph: "📈 stretch goal incoming",
    telegraphMs: 2400,
    effect: { stress: +18, corporateLoyalty: +4 },
  },
  "wellness-mandate": {
    id: "wellness-mandate",
    label: "Mandatory Wellness Session",
    telegraph: "🧘 inhale… (you have no choice)",
    telegraphMs: 2000,
    effect: { stress: -4, corporateLoyalty: +6, sleepiness: +12, zoomies: -8 },
  },
  "vibes-check": {
    id: "vibes-check",
    label: "Vibes Check",
    telegraph: "🫥 'how are you, like, REALLY?'",
    telegraphMs: 1800,
    effect: { stress: +10, orangeCatIntelligence: +4 },
  },
  "mandatory-fun": {
    id: "mandatory-fun",
    label: "Mandatory Fun Event",
    telegraph: "🎉 trust fall in T-minus…",
    telegraphMs: 2400,
    effect: { stress: +16, zoomies: -10, corporateLoyalty: +8 },
  },
  "vision-rant": {
    id: "vision-rant",
    label: "Vision Rant",
    telegraph: "🎤 a poem about synergy",
    telegraphMs: 2600,
    effect: { sleepiness: +20, stress: +6, corporateLoyalty: +4 },
  },
  "sprint-replanning": {
    id: "sprint-replanning",
    label: "Surprise Sprint Replanning",
    telegraph: "🗒️ sticky notes everywhere",
    telegraphMs: 2200,
    effect: { stress: +14, zoomies: +6 },
  },
  "audit-call": {
    id: "audit-call",
    label: "Audit Call",
    telegraph: "🪤 a 'short' compliance review",
    telegraphMs: 2400,
    effect: { stress: +20, corporateLoyalty: -6 },
  },
};
