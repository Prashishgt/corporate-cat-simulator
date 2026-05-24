import type { Stats } from "./stats";

export type CatReaction =
  | "idle"
  | "smug"
  | "surprised"
  | "unhinged"
  | "sleepy"
  | "evil"
  | "loaf";

export interface ActionDef {
  id: string;
  label: string;
  emoji: string;
  hotkey?: string;
  deltas: Partial<Stats>;
  cooldownMs: number;
  shake?: boolean;
  reaction?: CatReaction;
  flavorTexts: string[];
  /** Probability (0-1) of triggering an event chain after this action. */
  consequence?: number;
}

export const ACTIONS: ActionDef[] = [
  {
    id: "sleep-meeting",
    label: "Sleep during meeting",
    emoji: "💤",
    hotkey: "1",
    deltas: { stress: -12, sleepiness: -18, corporateLoyalty: -4, hunger: +4 },
    cooldownMs: 9000,
    reaction: "sleepy",
    flavorTexts: [
      "You loaf on the keyboard. Camera mysteriously freezes.",
      "Snoring into the hot mic. Engineering manager calls it 'character'.",
      "You dream of a world without OKRs.",
      "Microsoft Teams marks you as 'Available 😴'.",
    ],
  },
  {
    id: "knock-coffee",
    label: "Knock coffee onto keyboard",
    emoji: "☕💥",
    hotkey: "2",
    deltas: { stress: -8, corporateLoyalty: -6, zoomies: +10, orangeCatIntelligence: -3 },
    cooldownMs: 8000,
    shake: true,
    reaction: "evil",
    flavorTexts: [
      "The MacBook is now seasoned with oat milk.",
      "IT just sighed across the open floor plan.",
      "Liquid found a way. The way is the keyboard.",
      "An entire Notion doc is now lore-only.",
    ],
  },
  {
    id: "ignore-slack",
    label: "Ignore 47 Slack notifications",
    emoji: "🔕",
    hotkey: "3",
    deltas: { stress: -6, corporateLoyalty: -3, zoomies: +2 },
    cooldownMs: 6000,
    reaction: "smug",
    flavorTexts: [
      "You marked 200 messages as read without reading them. Power move.",
      "Someone @here'd a dad joke. You absorbed none of it.",
      "Your status: 🟢 lying.",
      "A thread became a meeting because of your silence. You did this.",
    ],
  },
  {
    id: "meow-manager",
    label: "Meow at manager",
    emoji: "🗣️🐾",
    hotkey: "4",
    deltas: { zoomies: +8, corporateLoyalty: +2, stress: +3 },
    cooldownMs: 7000,
    reaction: "surprised",
    consequence: 0.35,
    flavorTexts: [
      "Manager mistakes it for feedback. Schedules a 1:1.",
      "You meowed. They said 'great point'.",
      "Eye contact held three seconds too long. They blinked first.",
      "It came out as a chirp. Now you're embarrassed.",
    ],
  },
  {
    id: "sit-on-laptop",
    label: "Sit on the laptop",
    emoji: "💻🐱",
    hotkey: "5",
    deltas: { sleepiness: -6, hunger: +2, corporateLoyalty: -2, zoomies: -4 },
    cooldownMs: 6500,
    reaction: "loaf",
    flavorTexts: [
      "Warm rectangle. Achieved.",
      "You closed 17 tabs with your butt. Two were unsaved.",
      "Slack went DND. You take credit.",
      "The trackpad opened forty-three Stack Overflow tabs.",
    ],
  },
  {
    id: "steal-lunch",
    label: "Steal coworker lunch",
    emoji: "🥡",
    hotkey: "6",
    deltas: { hunger: -22, corporateLoyalty: -8, stress: -4, zoomies: +4 },
    cooldownMs: 12000,
    reaction: "evil",
    consequence: 0.25,
    flavorTexts: [
      "Devoured a labeled tupperware. The label was 'PLEASE'.",
      "You ate Brad's salmon. Brad will rebuild.",
      "Communal fridge is now a crime scene.",
      "The lunch was vegan. You did not care.",
    ],
  },
  {
    id: "bathroom-break",
    label: "Suspiciously long bathroom break",
    emoji: "🚪",
    hotkey: "7",
    deltas: { stress: -10, sleepiness: -4, corporateLoyalty: -2 },
    cooldownMs: 11000,
    reaction: "smug",
    flavorTexts: [
      "You scrolled for 22 minutes. Touched zero grass.",
      "Pretended to take a call. Talked to no one.",
      "Read every label on every bottle of soap. Twice.",
      "Stared at the ceiling tile. Achieved enlightenment.",
    ],
  },
  {
    id: "cause-outage",
    label: "Accidentally cause production outage",
    emoji: "🔥",
    hotkey: "8",
    deltas: { stress: +18, corporateLoyalty: -14, zoomies: +14, orangeCatIntelligence: -10 },
    cooldownMs: 15000,
    shake: true,
    reaction: "unhinged",
    consequence: 0.8,
    flavorTexts: [
      "You walked on Enter. Production is now 'down'.",
      "A rollback ate the rollback. The rollback rolled forward.",
      "PagerDuty achieved sentience.",
      "Status page is now a single 🐈 emoji.",
    ],
  },
  {
    id: "pretend-work",
    label: "Pretend to work when boss walks by",
    emoji: "🧑‍💻",
    hotkey: "9",
    deltas: { corporateLoyalty: +9, stress: +4, zoomies: -2 },
    cooldownMs: 8000,
    reaction: "smug",
    flavorTexts: [
      "You opened a terminal and typed `htop`. Looked busy.",
      "Frowned at a Figma frame. Brilliant.",
      "Said 'leverage' twice in one breath. Promoted in spirit.",
      "Pretended to listen to a podcast. It was muted.",
    ],
  },
  {
    id: "standup-zero",
    label: "Attend standup with zero updates",
    emoji: "🧍",
    hotkey: "0",
    deltas: { stress: +6, corporateLoyalty: -1, sleepiness: +6, orangeCatIntelligence: +2 },
    cooldownMs: 10000,
    reaction: "idle",
    flavorTexts: [
      "'Yesterday: existed. Today: also existing. Blockers: meetings.'",
      "Said 'I'll take it offline'. Took nothing offline.",
      "Stared at the muted-mic icon for the whole standup.",
      "Camera off. Soul off.",
    ],
  },
];

export const ACTIONS_BY_ID: Record<string, ActionDef> = Object.fromEntries(
  ACTIONS.map((a) => [a.id, a])
);
