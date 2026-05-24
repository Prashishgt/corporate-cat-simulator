import type { StatKey } from "./stats";

export type CareerId =
  | "intern"
  | "junior"
  | "senior"
  | "scrum-master"
  | "founder"
  | "freelance"
  | "street-cat";

export interface CareerDef {
  id: CareerId;
  name: string;
  emoji: string;
  tagline: string;
  description: string;
  salaryMul: number;
  driftMul: Partial<Record<StatKey, number>>;
  /** Event IDs biased to spawn more for this career. */
  eventBias?: string[];
  /** Career-exclusive event IDs (only spawn if careerId === this). */
  exclusiveEvents?: string[];
  xpToNext?: number; // XP to advance to next career
  /** Promotion candidates (random pick among these). */
  promotesTo?: CareerId[];
}

export const CAREERS: Record<CareerId, CareerDef> = {
  intern: {
    id: "intern",
    name: "Intern Cat",
    emoji: "🧑‍🎓",
    tagline: "Has an LLM open in 14 tabs.",
    description: "Cheapest labor in the building. Free coffee tastes amazing.",
    salaryMul: 0.4,
    driftMul: { stress: 0.8, hunger: 1.2, sleepiness: 0.9 },
    xpToNext: 30,
    promotesTo: ["junior"],
  },
  junior: {
    id: "junior",
    name: "Junior Cat",
    emoji: "🐾",
    tagline: "Owns the bug tracker. Owned by the bug tracker.",
    description: "Gets blamed for things that broke before they joined.",
    salaryMul: 0.9,
    driftMul: { stress: 1.0 },
    xpToNext: 60,
    promotesTo: ["senior", "scrum-master"],
  },
  senior: {
    id: "senior",
    name: "Senior Cat",
    emoji: "👴",
    tagline: "Has Strong Opinions about indentation.",
    description: "Says 'it depends' in every meeting. Sometimes correctly.",
    salaryMul: 1.6,
    driftMul: { stress: 1.1, corporateLoyalty: 0.8 },
    xpToNext: 120,
    promotesTo: ["scrum-master", "founder", "freelance"],
  },
  "scrum-master": {
    id: "scrum-master",
    name: "Scrum Master Cat",
    emoji: "📋",
    tagline: "Their entire calendar is recurring 15-min meetings.",
    description: "Refactors the standup format every sprint. Velocity unchanged.",
    salaryMul: 1.4,
    driftMul: { sleepiness: 1.3, zoomies: 0.7, orangeCatIntelligence: 0.95 },
    eventBias: ["lastminute-meeting", "all-hands", "wellness-week"],
    xpToNext: 150,
    promotesTo: ["founder"],
  },
  founder: {
    id: "founder",
    name: "Startup Founder Cat",
    emoji: "🚀",
    tagline: "Hasn't slept since the seed round.",
    description: "Talks about 'the mission'. Pays in equity-flavored air.",
    salaryMul: 2.4,
    driftMul: { stress: 1.5, sleepiness: 1.3, hunger: 1.2 },
    exclusiveEvents: ["investor-call", "cofounder-quit"],
    xpToNext: 200,
    promotesTo: ["street-cat"],
  },
  freelance: {
    id: "freelance",
    name: "Freelance Cat",
    emoji: "🛋️",
    tagline: "Invoiced you in 2023. Will follow up in 2026.",
    description: "Works from a sunbeam. Income variance: terrifying.",
    salaryMul: 1.1,
    driftMul: { stress: 0.7, zoomies: 1.2, corporateLoyalty: 0.4 },
    exclusiveEvents: ["existential-crisis-3am", "client-ghosted"],
    xpToNext: 100,
    promotesTo: ["founder", "street-cat"],
  },
  "street-cat": {
    id: "street-cat",
    name: "Unemployed Street Cat",
    emoji: "🐈‍⬛",
    tagline: "Truly free. Concerningly so.",
    description: "No deadlines, no Slack, no salary, no shoes.",
    salaryMul: 0.05,
    driftMul: { stress: 0.3, hunger: 2.0, zoomies: 2.0, corporateLoyalty: 0 },
    exclusiveEvents: ["dumpster-treasure", "alley-debate"],
  },
};

export const CAREER_LIST = Object.values(CAREERS);
