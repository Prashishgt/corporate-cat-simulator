import type { StatKey } from "./stats";

export type DisasterId =
  | "coffee-explosion"
  | "internet-died"
  | "surprise-audit"
  | "crypto-presentation"
  | "ai-replaced-support"
  | "mandatory-retreat"
  | "motivational-speaker"
  | "fire-drill";

export interface DisasterDef {
  id: DisasterId;
  title: string;
  emoji: string;
  message: string;
  durationMs: number;
  driftMul: Partial<Record<StatKey, number>>;
  /** Apps that go offline ("DISCONNECTED" overlay). */
  lockedApps?: string[];
  /** Multiplier on random event spawn rate. */
  eventRateMul?: number;
  affectedSystems: string[];
  /** Optional minigame that pops once at start. */
  minigame?: string;
}

export const DISASTERS: Record<DisasterId, DisasterDef> = {
  "coffee-explosion": {
    id: "coffee-explosion",
    title: "Coffee Machine Detonated",
    emoji: "☕💥",
    message: "The good one. The Italian one. Everyone has lost the ability to function.",
    durationMs: 60000,
    driftMul: { sleepiness: 1.8, stress: 1.4 },
    affectedSystems: ["kitchen", "morale"],
  },
  "internet-died": {
    id: "internet-died",
    title: "Office Internet Died",
    emoji: "📡",
    message: "IT says it's a 'transient issue'. (it is not.)",
    durationMs: 75000,
    driftMul: { stress: 1.6, corporateLoyalty: 1.2 },
    lockedApps: ["slack", "email", "jira"],
    eventRateMul: 0.3,
    affectedSystems: ["slack", "email", "jira"],
    minigame: "reconnect-prod",
  },
  "surprise-audit": {
    id: "surprise-audit",
    title: "Surprise Compliance Audit",
    emoji: "📋",
    message: "Auditors walking the floor. Look productive. Look BUSY.",
    durationMs: 90000,
    driftMul: { stress: 1.8, corporateLoyalty: 1.6 },
    affectedSystems: ["everything"],
  },
  "crypto-presentation": {
    id: "crypto-presentation",
    title: "Crypto Pivot All-Hands",
    emoji: "🪙",
    message: "We're now a blockchain company. Again. The slides are 96 slides long.",
    durationMs: 80000,
    driftMul: { sleepiness: 3.0, zoomies: 0.4 },
    affectedSystems: ["focus", "souls"],
  },
  "ai-replaced-support": {
    id: "ai-replaced-support",
    title: "AI Replaced Customer Support",
    emoji: "🤖",
    message: "Tickets are now being answered by a model named 'helpful-bot-v3'. It is, in fact, not helpful.",
    durationMs: 60000,
    driftMul: { stress: 1.5 },
    affectedSystems: ["support", "humanity"],
  },
  "mandatory-retreat": {
    id: "mandatory-retreat",
    title: "Mandatory Offsite Retreat",
    emoji: "🏕️",
    message: "Trust falls. Vision boards. A rope course. Saturday and Sunday. Bring your laptop just in case.",
    durationMs: 100000,
    driftMul: { stress: 1.5, sleepiness: 1.2, corporateLoyalty: 1.3 },
    affectedSystems: ["weekend", "boundaries"],
  },
  "motivational-speaker": {
    id: "motivational-speaker",
    title: "Motivational Speaker Booked",
    emoji: "🎤",
    message: "He climbed Everest. He wants you to know about it. For 90 minutes. In a stuffy ballroom.",
    durationMs: 70000,
    driftMul: { sleepiness: 2.0, orangeCatIntelligence: 0.9 },
    affectedSystems: ["focus"],
  },
  "fire-drill": {
    id: "fire-drill",
    title: "Fire Drill",
    emoji: "🚨",
    message: "Everyone is in the parking lot. Karen is taking attendance.",
    durationMs: 45000,
    driftMul: { zoomies: 1.6, hunger: 1.3 },
    affectedSystems: ["building"],
  },
};

export const DISASTER_LIST = Object.values(DISASTERS);
