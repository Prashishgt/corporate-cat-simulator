export type MinigameId =
  | "standup-survival"
  | "reconnect-prod"
  | "avoid-eye-contact"
  | "typing-speed"
  | "snack-theft";

export interface MinigameMeta {
  id: MinigameId;
  title: string;
  emoji: string;
  blurb: string;
  rewardOnWin: {
    stress?: number;
    corporateLoyalty?: number;
    zoomies?: number;
    careerXP?: number;
    feed?: string;
  };
  penaltyOnLose: {
    stress?: number;
    corporateLoyalty?: number;
    feed?: string;
  };
}

export const MINIGAMES: Record<MinigameId, MinigameMeta> = {
  "standup-survival": {
    id: "standup-survival",
    title: "Standup Survival",
    emoji: "🧍",
    blurb: "Hit SPACE the moment your manager says 'any blockers?' to you. Not before. Not after.",
    rewardOnWin: { stress: -12, corporateLoyalty: +6, feed: "You said 'all good' with conviction. Standup ended four minutes early." },
    penaltyOnLose: { stress: +12, corporateLoyalty: -4, feed: "You said 'wait sorry can you repeat that' and made it everyone's problem." },
  },
  "reconnect-prod": {
    id: "reconnect-prod",
    title: "Reconnect Production",
    emoji: "🛠️",
    blurb: "Type the access code before the alarm runs out. No backspace.",
    rewardOnWin: { stress: -8, careerXP: +10, feed: "prod is back. nobody knows what you did. they're calling you a hero." },
    penaltyOnLose: { stress: +18, corporateLoyalty: -8, feed: "you mistyped. the database is fine but the marketing site now shows a cat emoji." },
  },
  "avoid-eye-contact": {
    id: "avoid-eye-contact",
    title: "Avoid Eye Contact",
    emoji: "👀",
    blurb: "Whenever an eye appears, click the OPPOSITE quadrant. Survive 8 seconds.",
    rewardOnWin: { stress: -10, zoomies: -6, feed: "you escaped the 1:1 by sheer pretending-to-be-busy." },
    penaltyOnLose: { stress: +14, feed: "you made eye contact. they're walking over. there's no escape." },
  },
  "typing-speed": {
    id: "typing-speed",
    title: "Typing Speed Check",
    emoji: "⌨️",
    blurb: "Type the sentence faster than the threshold. Your manager is watching.",
    rewardOnWin: { stress: -6, corporateLoyalty: +4, careerXP: +6, feed: "you typed fast enough to look productive." },
    penaltyOnLose: { stress: +10, corporateLoyalty: -3, feed: "they noticed you use two fingers." },
  },
  "snack-theft": {
    id: "snack-theft",
    title: "Stealth Snack Theft",
    emoji: "🍪",
    blurb: "Hold the snack. Release before the proximity bar fills.",
    rewardOnWin: { stress: -8, zoomies: +6, feed: "you got the snack. nobody saw. the snack was worth it." },
    penaltyOnLose: { stress: +6, corporateLoyalty: -6, feed: "you were caught. you bowed apologetically. you bowed too much." },
  },
};

export const MINIGAME_LIST = Object.values(MINIGAMES);
