import type { Stats } from "./stats";
import type { CatReaction } from "./actions";
import type { CareerId } from "./careers";

export interface EventChoice {
  label: string;
  emoji?: string;
  deltas?: Partial<Stats>;
  unlock?: string; // achievement id
  flavor?: string;
  /** Side-effect signals consumed by the store. */
  side?: "promote" | "demote" | "career-xp" | "braincell";
  sideValue?: string | number;
}

export interface EventDef {
  id: string;
  weight: number;
  title: string;
  message: string;
  emoji: string;
  deltas?: Partial<Stats>;
  shake?: boolean;
  reaction?: CatReaction;
  choices?: EventChoice[];
  /** Restrict spawn pool to these careers. */
  careers?: CareerId[];
  /** Restrict spawn pool to these personalities. */
  personalities?: string[];
  /** Triggers a minigame on appearance. */
  minigame?: string;
}

export const RANDOM_EVENTS: EventDef[] = [
  {
    id: "lastminute-meeting",
    weight: 6,
    title: "Last-minute meeting",
    emoji: "📅",
    message: "Your manager added a 'quick sync' five minutes from now. No agenda.",
    deltas: { stress: +8, sleepiness: +4 },
    reaction: "surprised",
    choices: [
      { label: "Join, camera off, mute always", emoji: "🎥", deltas: { stress: -4, corporateLoyalty: +3, sleepiness: +6 } },
      { label: "Decline with 'conflict'", emoji: "❌", deltas: { stress: -2, corporateLoyalty: -6, zoomies: +4 } },
      { label: "Bring a real fish to the meeting", emoji: "🐟", deltas: { zoomies: +12, orangeCatIntelligence: -8, corporateLoyalty: -3 }, unlock: "method-actor" },
    ],
  },
  {
    id: "quick-call",
    weight: 6,
    title: "'hop on a quick call?'",
    emoji: "📞",
    message: "Coworker says it'll be five minutes. It will not be five minutes.",
    reaction: "unhinged",
    choices: [
      { label: "Accept (it will be 47 minutes)", deltas: { stress: +10, corporateLoyalty: +4 } },
      { label: "Reply 'can this be an email'", deltas: { stress: -4, corporateLoyalty: -3, zoomies: +3 } },
    ],
  },
  {
    id: "hr-zoomies",
    weight: 4,
    title: "HR noticed your zoomies",
    emoji: "📋",
    message: "Karen from People Ops would like to chat about 'workplace energy levels'.",
    deltas: { stress: +10, zoomies: -20, corporateLoyalty: -2 },
    reaction: "surprised",
  },
  {
    id: "laser-pointer",
    weight: 8,
    title: "🔴 A red dot appeared",
    emoji: "🔴",
    message: "Pure evil. It moves. It is mocking you. RESOLVE THIS.",
    deltas: { zoomies: +30, stress: -10, orangeCatIntelligence: -8 },
    shake: true,
    reaction: "unhinged",
  },
  {
    id: "slack-flood",
    weight: 7,
    title: "47 unread notifications",
    emoji: "💬",
    message: "Slack has achieved critical mass. Three threads, one rant, an emoji war.",
    deltas: { stress: +12 },
    reaction: "surprised",
  },
  {
    id: "we-are-a-family",
    weight: 5,
    title: "'we're a family here'",
    emoji: "👨‍👩‍👧",
    message: "Someone said it in all-hands. Out loud. With a straight face.",
    deltas: { stress: +6, corporateLoyalty: -10, zoomies: +6 },
    reaction: "evil",
  },
  {
    id: "free-pizza",
    weight: 5,
    title: "🍕 Free pizza in the kitchen",
    emoji: "🍕",
    message: "It's lukewarm. The crust is sentient. There are exactly 11 slices.",
    deltas: { hunger: -28, stress: -6, sleepiness: +4 },
    reaction: "smug",
  },
  {
    id: "reorg",
    weight: 3,
    title: "🌀 Surprise reorg",
    emoji: "🌀",
    message: "You now report to someone you've never met who reports to you.",
    deltas: { stress: +14, corporateLoyalty: -8, orangeCatIntelligence: -5 },
    shake: true,
    reaction: "unhinged",
  },
  {
    id: "wellness-week",
    weight: 4,
    title: "It's Wellness Week™",
    emoji: "🧘",
    message: "Mandatory mindfulness session. Snacks not provided.",
    reaction: "idle",
    choices: [
      { label: "Attend, judge silently", deltas: { stress: -8, corporateLoyalty: +4, sleepiness: +6 } },
      { label: "Skip, log into Jira instead", deltas: { stress: +6, corporateLoyalty: +2 } },
      { label: "Take a real nap on the wellness mat", deltas: { sleepiness: -30, stress: -14, corporateLoyalty: -3 }, unlock: "professional-napper" },
    ],
  },
  {
    id: "all-hands",
    weight: 4,
    title: "All-hands meeting",
    emoji: "🎤",
    message: "The CEO is using a slide template they made themselves. We're 8 minutes in.",
    deltas: { sleepiness: +14, stress: +2, zoomies: -4 },
    reaction: "sleepy",
  },
  {
    id: "open-window",
    weight: 5,
    title: "Bird detected outside window",
    emoji: "🪟🐦",
    message: "Chittering activated. Tail thrashing. Forty-three percent of brain occupied.",
    deltas: { zoomies: +18, orangeCatIntelligence: -6, stress: -6 },
    reaction: "unhinged",
  },
  {
    id: "performance-review",
    weight: 3,
    title: "Performance review scheduled",
    emoji: "📈",
    message: "Your manager says it's a 'low stakes conversation'. It is not.",
    deltas: { stress: +16, corporateLoyalty: +3 },
    reaction: "surprised",
    choices: [
      { label: "Pad self-review with synergy verbs", deltas: { corporateLoyalty: +10, orangeCatIntelligence: +4, stress: +4 } },
      { label: "Submit a single sentence: 'i tried.'", deltas: { stress: -8, corporateLoyalty: -10, zoomies: +6 }, unlock: "i-tried" },
    ],
  },
  {
    id: "wfh-day",
    weight: 4,
    title: "Remote-work Wednesday",
    emoji: "🏠",
    message: "You attend standup from a sunbeam.",
    deltas: { stress: -10, sleepiness: -6, zoomies: +4 },
    reaction: "loaf",
  },
  {
    id: "promotion",
    weight: 2,
    title: "🎉 Surprise promotion",
    emoji: "🏆",
    message: "Nobody knows why. Your title is now 'Senior Staff Cat'.",
    deltas: { corporateLoyalty: +20, stress: +10, orangeCatIntelligence: +6 },
    reaction: "smug",
  },
  {
    id: "intern-question",
    weight: 4,
    title: "Intern asks for help",
    emoji: "🧑‍🎓",
    message: "They want to learn. Your only skill is napping.",
    choices: [
      { label: "Mentor with grace", deltas: { corporateLoyalty: +8, stress: +4 } },
      { label: "Send them a Wikipedia link", deltas: { stress: -2, corporateLoyalty: -3, zoomies: +2 } },
      { label: "Knock their water bottle over", deltas: { zoomies: +10, corporateLoyalty: -4 } },
    ],
  },
  {
    id: "vendor-demo",
    weight: 3,
    title: "Vendor demo invite",
    emoji: "🪤",
    message: "'Just 15 minutes' for a 'quick chat' about 'AI-powered synergy'.",
    deltas: { stress: +6, corporateLoyalty: -2 },
    reaction: "evil",
  },
  {
    id: "snack-bowl",
    weight: 5,
    title: "Snack bowl restocked",
    emoji: "🍪",
    message: "The good ones. The wrapped ones. Limited time only.",
    deltas: { hunger: -18, zoomies: +4 },
    reaction: "smug",
  },

  // ---- V2: minigame triggers ----
  {
    id: "standup-time",
    weight: 5,
    title: "📣 Standup starting",
    emoji: "📣",
    message: "Someone's going to ask 'any blockers?' soon. You'd better be ready.",
    reaction: "surprised",
    minigame: "standup-survival",
  },
  {
    id: "snack-opportunity",
    weight: 4,
    title: "🍪 Unattended snack spotted",
    emoji: "🍪",
    message: "Kitchen is empty. Snack is right there. The window is small.",
    reaction: "evil",
    minigame: "snack-theft",
  },
  {
    id: "manager-stare",
    weight: 4,
    title: "👀 Manager is staring",
    emoji: "👀",
    message: "Across the open floor. You feel it. Do not make eye contact.",
    reaction: "surprised",
    minigame: "avoid-eye-contact",
  },

  // ---- V2: career-exclusive ----
  {
    id: "investor-call",
    weight: 5,
    title: "Investor call in 10 minutes",
    emoji: "💸",
    message: "They want 'a quick update on traction'. There is no traction.",
    reaction: "unhinged",
    careers: ["founder"],
    choices: [
      { label: "Wing it with a vision speech", deltas: { stress: +14, corporateLoyalty: +12 }, side: "career-xp", sideValue: 15 },
      { label: "Pivot live on the call", deltas: { stress: +20, zoomies: +10 } },
    ],
  },
  {
    id: "cofounder-quit",
    weight: 2,
    title: "Your cofounder just quit",
    emoji: "📨",
    message: "via slack. with one sentence. and a peace emoji.",
    deltas: { stress: +24, corporateLoyalty: -10, zoomies: +8 },
    reaction: "unhinged",
    careers: ["founder"],
  },
  {
    id: "existential-crisis-3am",
    weight: 5,
    title: "🌃 3am existential crisis",
    emoji: "🌃",
    message: "You're staring at the ceiling. The invoice is 47 days overdue.",
    deltas: { stress: +12, sleepiness: -10 },
    reaction: "unhinged",
    careers: ["freelance"],
  },
  {
    id: "client-ghosted",
    weight: 4,
    title: "Client ghosted you",
    emoji: "👻",
    message: "Your last 4 emails. Read. Unanswered. The vibes are clear.",
    deltas: { stress: +10, corporateLoyalty: -6 },
    reaction: "evil",
    careers: ["freelance"],
  },
  {
    id: "dumpster-treasure",
    weight: 6,
    title: "🗑️ Dumpster treasure",
    emoji: "🗑️",
    message: "Half a tuna sandwich. Mostly clean. Today is your day.",
    deltas: { hunger: -30, stress: -6, zoomies: +6 },
    careers: ["street-cat"],
  },
  {
    id: "alley-debate",
    weight: 4,
    title: "Alley philosophy debate",
    emoji: "🐈‍⬛",
    message: "Another cat argues there's no such thing as Monday. You agree.",
    deltas: { stress: -12, orangeCatIntelligence: +6 },
    careers: ["street-cat"],
  },

  // ---- V2: braincell moment ----
  {
    id: "braincell-arrived",
    weight: 1,
    title: "✨ The Braincell Has Arrived ✨",
    emoji: "✨",
    message: "For thirty glorious seconds, you understand things.",
    reaction: "smug",
    personalities: ["orange"],
    choices: [
      { label: "Use it to crush a deliverable", deltas: { corporateLoyalty: +10, orangeCatIntelligence: +20, stress: -6 }, side: "braincell", sideValue: 30 },
      { label: "Use it to question your life choices", deltas: { stress: +14, orangeCatIntelligence: +10 }, side: "braincell", sideValue: 30 },
    ],
  },

  // ---- V2: promotion event chain ----
  {
    id: "promotion-offer",
    weight: 3,
    title: "📈 Promotion Offered",
    emoji: "📈",
    message: "Your manager wants 'a quick chat' (good kind, this time, allegedly).",
    reaction: "surprised",
    choices: [
      { label: "Accept (more responsibility, more meetings)", deltas: { stress: +8, corporateLoyalty: +12 }, side: "promote" },
      { label: "Decline politely (preserve the vibes)", deltas: { stress: -6, corporateLoyalty: -4 } },
      { label: "Counter with: 'i'd rather have fish'", deltas: { hunger: -10, corporateLoyalty: -8, zoomies: +8 } },
    ],
  },
  {
    id: "pip-warning",
    weight: 2,
    title: "🟥 Performance Improvement Plan",
    emoji: "🟥",
    message: "HR scheduled 'a structured conversation'. You're a structured cat.",
    reaction: "unhinged",
    choices: [
      { label: "Promise to improve", deltas: { stress: +14, corporateLoyalty: +6 } },
      { label: "Quit before they finish reading the doc", deltas: { stress: -10, corporateLoyalty: -30, zoomies: +10 }, side: "demote" },
    ],
  },
];
