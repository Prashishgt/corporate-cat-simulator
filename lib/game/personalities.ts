import type { Stats, StatKey } from "./stats";

export interface Personality {
  id: string;
  name: string;
  emoji: string;
  catEmoji: string; // the face shown in OfficeStage
  tagline: string;
  description: string;
  /** Added to default starting stats. */
  startOffsets: Partial<Stats>;
  /** Multipliers on passive drift per second. 1 = default. */
  driftMul: Partial<Record<StatKey, number>>;
  /** A signature line shown in the picker + occasionally in the feed. */
  signature: string;
  accent: string; // tailwind hue style for the card glow
}

export const PERSONALITIES: Personality[] = [
  {
    id: "orange",
    name: "Orange Cat",
    emoji: "🟠",
    catEmoji: "🐱",
    tagline: "Two brain cells. Both currently fighting.",
    description: "Empty head, full heart. Resistant to suspicion. Wildly chaotic.",
    startOffsets: { orangeCatIntelligence: -25, zoomies: +20, corporateLoyalty: +5 },
    driftMul: { zoomies: 1.6, orangeCatIntelligence: 0.8, stress: 0.7 },
    signature: "what if i pressed every button at once",
    accent: "18 100% 68%",
  },
  {
    id: "void",
    name: "Corporate Void",
    emoji: "🕳️",
    catEmoji: "🐈‍⬛",
    tagline: "A black cat in business casual. Eats light.",
    description: "Absorbs all stress in the room. Loyalty drifts slower. Slightly cursed.",
    startOffsets: { stress: -10, corporateLoyalty: +15, zoomies: -10 },
    driftMul: { stress: 0.6, corporateLoyalty: 0.5, sleepiness: 1.2 },
    signature: "i have read every email. none mattered.",
    accent: "280 90% 70%",
  },
  {
    id: "persian",
    name: "Sleepy Persian",
    emoji: "😴",
    catEmoji: "🐈",
    tagline: "Powered entirely by sunbeams.",
    description: "Always sleepy. Naps restore more. Catastrophically chill.",
    startOffsets: { sleepiness: +20, stress: -15, zoomies: -20 },
    driftMul: { sleepiness: 1.5, stress: 0.7, zoomies: 0.6 },
    signature: "five more minutes (it has been seven hours)",
    accent: "220 90% 70%",
  },
  {
    id: "gremlin",
    name: "Gremlin Kitten",
    emoji: "😼",
    catEmoji: "😼",
    tagline: "Pure chaos in a small jacket.",
    description: "Faster everything. Higher highs, lower lows, no survival instinct.",
    startOffsets: { zoomies: +30, hunger: +10, corporateLoyalty: -10 },
    driftMul: { zoomies: 1.8, hunger: 1.4, stress: 1.2 },
    signature: "i WILL knock over the espresso machine",
    accent: "340 90% 72%",
  },
  {
    id: "black",
    name: "Black Cat",
    emoji: "🐈‍⬛",
    catEmoji: "🐈‍⬛",
    tagline: "Crosses your path. Crashes your build.",
    description: "Better at causing outages. Worse at loyalty. Vibes immaculate.",
    startOffsets: { corporateLoyalty: -5, orangeCatIntelligence: +10, zoomies: +5 },
    driftMul: { corporateLoyalty: 1.2, stress: 0.9 },
    signature: "it was working in staging",
    accent: "260 30% 50%",
  },
];

export const PERSONALITY_BY_ID: Record<string, Personality> = Object.fromEntries(
  PERSONALITIES.map((p) => [p.id, p])
);
