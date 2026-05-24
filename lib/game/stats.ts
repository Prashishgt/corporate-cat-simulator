export type StatKey =
  | "stress"
  | "hunger"
  | "sleepiness"
  | "zoomies"
  | "corporateLoyalty"
  | "orangeCatIntelligence";

export type Stats = Record<StatKey, number>;

export const STAT_META: Record<
  StatKey,
  { label: string; emoji: string; hue: string; invert?: boolean; desc: string }
> = {
  stress: {
    label: "Stress",
    emoji: "😾",
    hue: "0 80% 65%",
    desc: "Hits 100 → angry email sent. Career over.",
  },
  hunger: {
    label: "Hunger",
    emoji: "🍣",
    hue: "32 100% 62%",
    desc: "Cat is increasingly aware of the fridge.",
  },
  sleepiness: {
    label: "Sleepiness",
    emoji: "💤",
    hue: "220 90% 70%",
    desc: "Sixteen-hour nap pending.",
  },
  zoomies: {
    label: "Zoomies",
    emoji: "💨",
    hue: "180 90% 60%",
    desc: "Chaos meter. Above 80 = unhinged behavior.",
  },
  corporateLoyalty: {
    label: "Corp. Loyalty",
    emoji: "👔",
    hue: "150 60% 55%",
    desc: "Hits 0 → escorted out by security.",
  },
  orangeCatIntelligence: {
    label: "Orange Cat IQ",
    emoji: "🟠",
    hue: "18 100% 68%",
    desc: "Lower = funnier. Higher = suspicious.",
  },
};

export const DEFAULT_STATS: Stats = {
  stress: 20,
  hunger: 30,
  sleepiness: 35,
  zoomies: 45,
  corporateLoyalty: 70,
  orangeCatIntelligence: 30,
};

export function burnout(s: Stats) {
  return Math.round(
    s.stress * 0.5 + s.sleepiness * 0.3 + (100 - s.corporateLoyalty) * 0.2
  );
}

export function isGameOver(s: Stats): { over: boolean; reason?: string } {
  if (s.stress >= 100)
    return {
      over: true,
      reason:
        "You sent The Email. It used the phrase 'with all due respect'. HR is currently sprinting toward you.",
    };
  if (s.corporateLoyalty <= 0)
    return {
      over: true,
      reason:
        "Security escorted you to the lobby. You knocked over a Keurig and a plant on the way out. Iconic exit.",
    };
  if (s.hunger >= 100)
    return {
      over: true,
      reason:
        "You ate the office plant. Then a USB cable. Animal control has been called.",
    };
  return { over: false };
}

export function applyDeltas(s: Stats, d: Partial<Stats>): Stats {
  const next = { ...s };
  for (const k of Object.keys(d) as StatKey[]) {
    next[k] = Math.max(0, Math.min(100, next[k] + (d[k] ?? 0)));
  }
  return next;
}
