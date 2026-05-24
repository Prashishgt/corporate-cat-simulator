import type { Stats } from "./stats";

export interface AchievementCtx {
  stats: Stats;
  day: number;
  salary: number;
  actionsTaken: Record<string, number>;
  totalActions: number;
  outagesCaused: number;
  meowsAtManager: number;
  napsTaken: number;
  triggeredIds: Set<string>;
}

export interface AchievementDef {
  id: string;
  emoji: string;
  title: string;
  description: string;
  predicate: (ctx: AchievementCtx) => boolean;
}

export const ACHIEVEMENTS: AchievementDef[] = [
  {
    id: "survived-monday",
    emoji: "📅",
    title: "Survived Monday",
    description: "Reached Day 2 without crying in the parking lot.",
    predicate: (c) => c.day >= 2,
  },
  {
    id: "destroyed-production",
    emoji: "🔥",
    title: "Destroyed Production",
    description: "Caused at least one outage. Pager has feelings.",
    predicate: (c) => c.outagesCaused >= 1,
  },
  {
    id: "professional-napper",
    emoji: "💤",
    title: "Professional Napper",
    description: "Eight naps. Eight. That's a job now.",
    predicate: (c) => c.napsTaken >= 8,
  },
  {
    id: "unemployed-anypercent",
    emoji: "🏃",
    title: "Unemployed Any% Speedrun",
    description: "Got fired before lunch. Glorious.",
    predicate: (c) => c.day <= 1 && c.stats.corporateLoyalty <= 0,
  },
  {
    id: "promoted-despite-everything",
    emoji: "🏆",
    title: "Promoted Despite Everything",
    description: "Reached Day 7 with corporate loyalty above 80. Suspicious.",
    predicate: (c) => c.day >= 7 && c.stats.corporateLoyalty >= 80,
  },
  {
    id: "zoomies-singularity",
    emoji: "💨",
    title: "Zoomies Singularity",
    description: "Hit max zoomies. Reality bent. The CTO blinked.",
    predicate: (c) => c.stats.zoomies >= 100,
  },
  {
    id: "method-actor",
    emoji: "🎭",
    title: "Method Actor",
    description: "Brought a real fish to a video call.",
    predicate: (c) => c.triggeredIds.has("method-actor"),
  },
  {
    id: "i-tried",
    emoji: "📝",
    title: "i tried.",
    description: "Submitted a one-sentence self-review. Iconic.",
    predicate: (c) => c.triggeredIds.has("i-tried"),
  },
  {
    id: "slack-saint",
    emoji: "🔕",
    title: "Slack Saint",
    description: "Ignored Slack 15 times in one run.",
    predicate: (c) => (c.actionsTaken["ignore-slack"] ?? 0) >= 15,
  },
  {
    id: "manager-whisperer",
    emoji: "🗣️",
    title: "Manager Whisperer",
    description: "Meowed at the manager 10 times. They are now slightly afraid.",
    predicate: (c) => c.meowsAtManager >= 10,
  },
  {
    id: "loaf-mode",
    emoji: "🍞",
    title: "Loaf Mode",
    description: "Sat on the laptop 12 times in one run.",
    predicate: (c) => (c.actionsTaken["sit-on-laptop"] ?? 0) >= 12,
  },
  {
    id: "six-figure-feline",
    emoji: "💰",
    title: "Six-Figure Feline",
    description: "Survived long enough to bank $100,000.",
    predicate: (c) => c.salary >= 100000,
  },
  {
    id: "feral-mode",
    emoji: "😼",
    title: "Feral Mode",
    description: "Orange Cat IQ dropped below 5. You ascend.",
    predicate: (c) => c.stats.orangeCatIntelligence <= 5,
  },
  {
    id: "iron-paw",
    emoji: "🛡️",
    title: "Iron Paw",
    description: "Took 50 actions in a single run.",
    predicate: (c) => c.totalActions >= 50,
  },

  // ---- V2 ----
  {
    id: "first-boss",
    emoji: "🥊",
    title: "First Blood",
    description: "Defeated your first corporate boss.",
    predicate: (c) => c.triggeredIds.has("boss-defeated"),
  },
  {
    id: "mike-down",
    emoji: "👨‍💼",
    title: "Mike, Defeated",
    description: "Survived Micromanagement Mike.",
    predicate: (c) => c.triggeredIds.has("boss-defeated-mike"),
  },
  {
    id: "karen-down",
    emoji: "🧑‍💼",
    title: "Karen, Defeated",
    description: "Survived HR Karen.",
    predicate: (c) => c.triggeredIds.has("boss-defeated-karen"),
  },
  {
    id: "ceo-down",
    emoji: "🦸",
    title: "The CEO, Defeated",
    description: "Survived The CEO. Got the plaque.",
    predicate: (c) => c.triggeredIds.has("boss-defeated-ceo"),
  },
  {
    id: "agile-down",
    emoji: "🧙",
    title: "Sticky-Note Slayer",
    description: "Survived The Agile Evangelist.",
    predicate: (c) => c.triggeredIds.has("boss-defeated-agile-evangelist"),
  },
  {
    id: "consultant-down",
    emoji: "📊",
    title: "Audit Survivor",
    description: "Survived the Productivity Consultant.",
    predicate: (c) => c.triggeredIds.has("boss-defeated-productivity-consultant"),
  },
  {
    id: "minigame-rookie",
    emoji: "🎮",
    title: "Minigame Rookie",
    description: "Won your first minigame.",
    predicate: (c) => c.triggeredIds.has("minigame-won"),
  },
  {
    id: "minigame-veteran",
    emoji: "🕹️",
    title: "Minigame Veteran",
    description: "Won 5 minigames in one run.",
    predicate: (c) => c.triggeredIds.has("minigame-vet"),
  },
  {
    id: "freelance-arc",
    emoji: "🛋️",
    title: "Logged Off (sort of)",
    description: "Reached Freelance Cat.",
    predicate: (c) => c.triggeredIds.has("career-freelance"),
  },
  {
    id: "founder-arc",
    emoji: "🚀",
    title: "Has a Pitch Deck",
    description: "Reached Startup Founder Cat.",
    predicate: (c) => c.triggeredIds.has("career-founder"),
  },
  {
    id: "street-arc",
    emoji: "🐈‍⬛",
    title: "Truly Free",
    description: "Reached Unemployed Street Cat (by choice or not).",
    predicate: (c) => c.triggeredIds.has("career-street-cat"),
  },
  {
    id: "feral-vibes",
    emoji: "😼",
    title: "The Briefly Sentient",
    description: "Activated The Braincell event.",
    predicate: (c) => c.triggeredIds.has("braincell-triggered"),
  },
  {
    id: "drip-check",
    emoji: "🧢",
    title: "Drip Check",
    description: "Equipped 3 cosmetics at once.",
    predicate: (c) => c.triggeredIds.has("equipped-three"),
  },
  {
    id: "gossip-stopper",
    emoji: "🤐",
    title: "Lawyered Up",
    description: "Denied 5 rumors.",
    predicate: (c) => c.triggeredIds.has("gossip-5"),
  },
  {
    id: "disaster-survivor",
    emoji: "🌪️",
    title: "Disaster Survivor",
    description: "Lived through an office disaster.",
    predicate: (c) => c.triggeredIds.has("disaster-cleared"),
  },
];

export const ACHIEVEMENTS_BY_ID: Record<string, AchievementDef> = Object.fromEntries(
  ACHIEVEMENTS.map((a) => [a.id, a])
);
