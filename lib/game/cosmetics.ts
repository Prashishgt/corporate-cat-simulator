export type CosmeticSlot = "hat" | "neck" | "face" | "accessory";

export interface CosmeticDef {
  id: string;
  name: string;
  slot: CosmeticSlot;
  emoji: string;
  hint: string;
  /** How the player unlocks this item. */
  unlock: {
    kind:
      | "starter"
      | "achievement"
      | "boss"
      | "minigame"
      | "ending"
      | "career"
      | "day";
    value?: string | number;
  };
  /** Position offsets relative to the cat avatar center (in percentage of font size). */
  offset?: { x?: number; y?: number; rotate?: number; scale?: number };
}

export const COSMETICS: CosmeticDef[] = [
  // Starters
  { id: "party-hat", name: "Party Hat", slot: "hat", emoji: "🎉", hint: "free with login", unlock: { kind: "starter" }, offset: { y: -55, scale: 0.45 } },

  // Achievements
  { id: "tiny-tie", name: "Tiny Tie", slot: "neck", emoji: "👔", hint: "Defeat Micromanagement Mike.", unlock: { kind: "boss", value: "mike" }, offset: { y: 22, scale: 0.4 } },
  { id: "wellness-pin", name: "Wellness Pin", slot: "accessory", emoji: "🧘", hint: "Defeat HR Karen.", unlock: { kind: "boss", value: "karen" }, offset: { x: -25, y: 10, scale: 0.35 } },
  { id: "crown", name: "Cursed Crown", slot: "hat", emoji: "👑", hint: "Defeat The CEO.", unlock: { kind: "boss", value: "ceo" }, offset: { y: -55, scale: 0.45 } },
  { id: "sticky-note-hat", name: "Sticky-Note Hat", slot: "hat", emoji: "🗒️", hint: "Defeat The Agile Evangelist.", unlock: { kind: "boss", value: "agile-evangelist" }, offset: { y: -50, scale: 0.4 } },
  { id: "monocle", name: "Monocle", slot: "face", emoji: "🧐", hint: "Defeat the Productivity Consultant.", unlock: { kind: "boss", value: "productivity-consultant" }, offset: { x: 12, y: -8, scale: 0.4 } },

  { id: "sunglasses", name: "Sunglasses", slot: "face", emoji: "🕶️", hint: "Stay cool past Day 5.", unlock: { kind: "day", value: 5 }, offset: { y: -6, scale: 0.5 } },
  { id: "hoodie", name: "Burnout Hoodie", slot: "neck", emoji: "🧥", hint: "Reach max burnout once.", unlock: { kind: "achievement", value: "zoomies-singularity" }, offset: { y: 28, scale: 0.55 } },
  { id: "fish", name: "Emotional Support Fish", slot: "accessory", emoji: "🐟", hint: "Achievement: Method Actor.", unlock: { kind: "achievement", value: "method-actor" }, offset: { x: 30, y: 18, scale: 0.4 } },
  { id: "flame-halo", name: "Flame Halo", slot: "hat", emoji: "🔥", hint: "Destroyed Production.", unlock: { kind: "achievement", value: "destroyed-production" }, offset: { y: -58, scale: 0.45 } },
  { id: "bowtie", name: "Bowtie", slot: "neck", emoji: "🎀", hint: "Win 3 minigames.", unlock: { kind: "minigame", value: 3 }, offset: { y: 22, scale: 0.4 } },
  { id: "headphones", name: "Headphones", slot: "face", emoji: "🎧", hint: "Survive a CEO All-Hands.", unlock: { kind: "achievement", value: "i-tried" }, offset: { y: -8, scale: 0.5 } },
  { id: "scarf", name: "Hand-Knit Scarf", slot: "neck", emoji: "🧣", hint: "Win 'Office Legend' ending.", unlock: { kind: "ending", value: "office-legend" }, offset: { y: 28, scale: 0.55 } },
  { id: "halo", name: "Holy Halo", slot: "hat", emoji: "😇", hint: "Win 'Escaped Corporate Life' ending.", unlock: { kind: "ending", value: "escaped" }, offset: { y: -55, scale: 0.45 } },
  { id: "devil-horns", name: "Devil Horns", slot: "hat", emoji: "😈", hint: "Win 'Became Feral' ending.", unlock: { kind: "ending", value: "feral" }, offset: { y: -55, scale: 0.45 } },
  { id: "briefcase", name: "Tiny Briefcase", slot: "accessory", emoji: "💼", hint: "Reach Senior Cat.", unlock: { kind: "career", value: "senior" }, offset: { x: 30, y: 22, scale: 0.4 } },
  { id: "founder-hoodie", name: "Founder Hoodie", slot: "neck", emoji: "🦄", hint: "Reach Startup Founder.", unlock: { kind: "career", value: "founder" }, offset: { y: 24, scale: 0.55 } },
];

export const COSMETICS_BY_ID: Record<string, CosmeticDef> = Object.fromEntries(
  COSMETICS.map((c) => [c.id, c])
);
