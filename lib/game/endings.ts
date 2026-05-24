export type EndingId =
  | "burnout"
  | "fired"
  | "startup-unicorn"
  | "office-legend"
  | "feral"
  | "escaped"
  | "eaten-in-1on1"
  | "ate-the-cable";

export type EndingAnimation = "fade" | "shatter" | "zoomout" | "crt-off" | "ascend";

export interface EndingDef {
  id: EndingId;
  title: string;
  emoji: string;
  tagline: string;
  flavor: string;
  animation: EndingAnimation;
  /** Tier displayed under title (S, A, B, C, F). */
  tier: "S" | "A" | "B" | "C" | "F";
  /** Cosmetic IDs unlocked alongside this ending. */
  unlocks?: string[];
  closingLine: string;
}

export const ENDINGS: Record<EndingId, EndingDef> = {
  burnout: {
    id: "burnout",
    title: "Burnout Ending",
    emoji: "🔥",
    tagline: "Sent The Email.",
    flavor: "You used 'with all due respect' three times. HR is currently sprinting.",
    animation: "crt-off",
    tier: "F",
    closingLine: "your auto-responder reads: 'i'm currently outside.'",
  },
  fired: {
    id: "fired",
    title: "Fired Ending",
    emoji: "🚪",
    tagline: "Escorted out, knocked over a plant.",
    flavor: "Loyalty hit zero. Security walked you to the lobby. You hissed at a Keurig.",
    animation: "shatter",
    tier: "C",
    closingLine: "your LinkedIn now reads: 'between things'.",
  },
  "startup-unicorn": {
    id: "startup-unicorn",
    title: "Startup Unicorn Ending",
    emoji: "🦄",
    tagline: "Sold the company. Vibes were funky.",
    flavor: "You IPO'd off a product nobody can describe. The S-1 has a typo. Worth $4B.",
    animation: "zoomout",
    tier: "S",
    unlocks: ["founder-hoodie"],
    closingLine: "TechCrunch headline: 'Cat secures $4B. Won't comment. Is asleep.'",
  },
  "office-legend": {
    id: "office-legend",
    title: "Office Legend Ending",
    emoji: "🏆",
    tagline: "Promoted Despite Everything.",
    flavor: "Thirty days of corporate. You survived. They named a conference room after you.",
    animation: "fade",
    tier: "A",
    unlocks: ["scarf"],
    closingLine: "you got a plaque. it spelled your name wrong.",
  },
  feral: {
    id: "feral",
    title: "Became Feral Ending",
    emoji: "😼",
    tagline: "Returned to nature. Inside the office.",
    flavor: "IQ approached zero. Zoomies approached infinity. You live in the ceiling now.",
    animation: "ascend",
    tier: "B",
    unlocks: ["devil-horns"],
    closingLine: "you can be heard at night. nobody has the heart to stop you.",
  },
  escaped: {
    id: "escaped",
    title: "Escaped Corporate Life Ending",
    emoji: "🌅",
    tagline: "Logged off. For real this time.",
    flavor: "You closed the laptop, put it in the freezer, and walked into the sun. You're a farmer now. You have a goat.",
    animation: "fade",
    tier: "S",
    unlocks: ["halo"],
    closingLine: "your last slack message was just: '🐈'",
  },
  "eaten-in-1on1": {
    id: "eaten-in-1on1",
    title: "Eaten Alive in a 1:1",
    emoji: "🩸",
    tagline: "The performance review went poorly.",
    flavor: "Stress hit 100 mid-boss-fight. The 1:1 became a hostage situation. There was no hostage.",
    animation: "crt-off",
    tier: "F",
    closingLine: "the meeting notes are sealed.",
  },
  "ate-the-cable": {
    id: "ate-the-cable",
    title: "Ate the USB Cable Ending",
    emoji: "🍴",
    tagline: "Hunger won.",
    flavor: "Animal control is professional but they are not happy. You are unrepentant.",
    animation: "fade",
    tier: "C",
    closingLine: "the cable was a USB-C. you regret nothing.",
  },
};

export const ENDING_LIST = Object.values(ENDINGS);
