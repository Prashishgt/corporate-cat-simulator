import type { Stats } from "./stats";
import type { CareerId } from "./careers";
import type { EndingId } from "./endings";

export interface EndingPickContext {
  stats: Stats;
  day: number;
  salary: number;
  careerId: CareerId;
  careerXP: number;
  bossesDefeatedCount: number;
  voluntaryLogoff?: boolean;
  inBossFight?: boolean;
  /** A specific terminal trigger the store passed in, useful for unique deaths. */
  trigger?: "stress" | "loyalty" | "hunger";
}

export function pickEnding(ctx: EndingPickContext): EndingId {
  if (ctx.voluntaryLogoff) {
    if (ctx.careerXP >= 200 || ctx.bossesDefeatedCount >= 3) return "escaped";
  }
  if (ctx.inBossFight && ctx.trigger === "stress") return "eaten-in-1on1";
  if (ctx.trigger === "hunger") return "ate-the-cable";

  // Startup unicorn: high $, low loyalty (sold out)
  if (ctx.salary >= 80000 && ctx.stats.corporateLoyalty <= 35 && ctx.careerId === "founder")
    return "startup-unicorn";

  // Office legend: long run + survived
  if (ctx.day >= 12 && ctx.bossesDefeatedCount >= 2) return "office-legend";

  // Feral: low IQ + high zoomies, regardless of loyalty
  if (ctx.stats.orangeCatIntelligence <= 10 && ctx.stats.zoomies >= 80)
    return "feral";

  if (ctx.trigger === "loyalty") return "fired";

  // Default: burnout
  return "burnout";
}
