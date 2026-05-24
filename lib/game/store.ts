import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import {
  DEFAULT_STATS,
  applyDeltas,
  burnout,
  isGameOver,
  type Stats,
} from "./stats";
import { ACTIONS_BY_ID, type CatReaction } from "./actions";
import { RANDOM_EVENTS, type EventChoice, type EventDef } from "./events";
import { ACHIEVEMENTS, type AchievementCtx } from "./achievements";
import { PERSONALITY_BY_ID, PERSONALITIES } from "./personalities";
import { SLACK_POOL, SLACK_USERS } from "./slackMessages";
import { EMAIL_POOL, type EmailMsg } from "./emails";
import { CAREERS, type CareerId } from "./careers";
import { BOSSES, BOSS_LIST, type BossId } from "./bosses";
import { ABILITIES, type AbilityId } from "./boss-abilities";
import { DISASTERS, DISASTER_LIST, type DisasterId } from "./disasters";
import { generateGossip, type GossipItem } from "./gossip";
import {
  maybeFakeFail,
  shuffleHotkeys,
  pickBraincellArrivedLine,
  pickBraincellLostLine,
  pickShuffleFlavor,
} from "./braincell";
import { COSMETICS, COSMETICS_BY_ID } from "./cosmetics";
import { MINIGAMES, type MinigameId } from "./minigames";
import { pickEnding } from "./ending-pick";
import type { EndingId } from "./endings";
import { pick, weightedPick } from "../utils";

export interface FeedItem {
  id: string;
  ts: number;
  emoji: string;
  text: string;
  tone?: "good" | "bad" | "neutral" | "chaos";
}

export interface SlackFeedItem {
  id: string;
  ts: number;
  user: string;
  avatar: string;
  channel: string;
  text: string;
}

export interface ProductivityPoint {
  t: number;
  productivity: number;
  perceived: number;
}

export interface SalaryPoint {
  day: number;
  salary: number;
  happiness: number;
}

export interface BossEncounter {
  bossId: BossId;
  hp: number;
  startedAt: number;
  abilityCooldownUntil: number;
  pendingAbility: { id: AbilityId; landsAt: number } | null;
}

export interface DisasterState {
  id: DisasterId;
  startedAt: number;
  endsAt: number;
}

export interface MinigameResult {
  won: boolean;
}

export interface RunStats {
  startedAt: number;
  meetingsSurvived: number;
  bossesBeaten: number;
  minigamesPlayed: number;
  minigamesWon: number;
  peakBurnout: number;
  totalGossipDenied: number;
}

export interface GameState {
  hydrated: boolean;
  started: boolean;
  gameOver: boolean;
  gameOverReason?: string;
  endingId: EndingId | null;

  personalityId: string | null;
  stats: Stats;
  day: number;
  salary: number;
  runId: number;

  feed: FeedItem[];
  slackFeed: SlackFeedItem[];
  emails: EmailMsg[];

  cooldowns: Record<string, number>;

  reaction: CatReaction;
  reactionUntil: number;
  shakeUntil: number;

  pendingEvent: EventDef | null;

  achievements: Record<string, number>;
  triggeredIds: string[];

  // counters
  actionsTaken: Record<string, number>;
  totalActions: number;
  outagesCaused: number;
  meowsAtManager: number;
  napsTaken: number;

  productivityHistory: ProductivityPoint[];
  salaryHistory: SalaryPoint[];

  // ---- V2 fields ----
  careerId: CareerId;
  careerXP: number;
  suspicion: number;
  gossipFeed: GossipItem[];
  activeBoss: BossEncounter | null;
  bossesDefeated: BossId[];
  activeDisaster: DisasterState | null;
  braincellActive: boolean;
  braincellUntil: number;
  shuffledHotkeys: Record<string, string> | null;
  shuffledUntil: number;
  cosmeticsUnlocked: string[];
  cosmeticsEquipped: Partial<Record<"hat" | "neck" | "face" | "accessory", string>>;
  activeMinigame: { id: MinigameId; startedAt: number } | null;
  minigameStats: Record<string, { plays: number; wins: number }>;
  runStats: RunStats;
  pawCursor: boolean;
  tickCount: number;
  desktopCorruption: { kind: "frozen-window" | "fake-alert" | "icon-glitch"; until: number; data?: string } | null;

  // ---- actions ----
  setHydrated: () => void;
  startGame: (personalityId: string) => void;
  newRun: () => void;
  reset: () => void;
  tick: () => void;
  takeAction: (actionId: string) => void;
  fireRandomEvent: () => void;
  resolveEvent: (choice?: EventChoice) => void;
  dismissEvent: () => void;
  pushSlack: () => void;
  pushEmail: () => void;
  triggerReaction: (r: CatReaction, ms?: number) => void;
  triggerShake: (ms?: number) => void;

  // V2
  spawnBoss: (forceId?: BossId) => void;
  damageBoss: (amount: number) => void;
  resolveAbility: (id: AbilityId) => void;
  endBoss: (defeated: boolean) => void;
  spawnDisaster: (forceId?: DisasterId) => void;
  clearDisaster: () => void;
  pushGossip: (forced?: boolean) => void;
  denyGossip: (id: string) => void;
  setCareer: (id: CareerId) => void;
  awardCareerXP: (amount: number) => void;
  promote: () => void;
  demote: (id?: CareerId) => void;
  startMinigame: (id: MinigameId) => void;
  finishMinigame: (result: MinigameResult) => void;
  startBraincell: (durationSec?: number) => void;
  shuffleKeys: () => void;
  unlockCosmetic: (id: string) => void;
  equipCosmetic: (slot: "hat" | "neck" | "face" | "accessory", id: string | null) => void;
  togglePawCursor: () => void;
  triggerDesktopCorruption: () => void;
  clearDesktopCorruption: () => void;
  voluntaryLogoff: () => void;
}

const MAX_FEED = 40;
const MAX_SLACK = 50;
const MAX_HIST = 40;
const MAX_GOSSIP = 30;

function emptyCounters() {
  return {
    actionsTaken: {} as Record<string, number>,
    totalActions: 0,
    outagesCaused: 0,
    meowsAtManager: 0,
    napsTaken: 0,
  };
}

function emptyRunStats(): RunStats {
  return {
    startedAt: Date.now(),
    meetingsSurvived: 0,
    bossesBeaten: 0,
    minigamesPlayed: 0,
    minigamesWon: 0,
    peakBurnout: 0,
    totalGossipDenied: 0,
  };
}

function withPersonalityStart(personalityId: string): Stats {
  const p = PERSONALITY_BY_ID[personalityId];
  if (!p) return { ...DEFAULT_STATS };
  return applyDeltas({ ...DEFAULT_STATS }, p.startOffsets);
}

function freshSlackSeed(): SlackFeedItem[] {
  const seed = SLACK_POOL.slice(0, 4);
  const t = Date.now();
  return seed.map((m, i) => {
    const u = SLACK_USERS.find((u) => u.user === m.user);
    return {
      id: `seed-${i}`,
      ts: t - (4 - i) * 60000,
      user: m.user,
      avatar: u?.avatar ?? "🙂",
      channel: m.channel,
      text: m.text,
    };
  });
}

function feedItem(
  emoji: string,
  text: string,
  tone: FeedItem["tone"] = "neutral"
): FeedItem {
  return { id: crypto.randomUUID(), ts: Date.now(), emoji, text, tone };
}

export const useGame = create<GameState>()(
  persist(
    (set, get) => ({
      hydrated: false,
      started: false,
      gameOver: false,
      gameOverReason: undefined,
      endingId: null,
      personalityId: null,
      stats: { ...DEFAULT_STATS },
      day: 1,
      salary: 0,
      runId: 1,
      feed: [],
      slackFeed: freshSlackSeed(),
      emails: EMAIL_POOL.slice(0, 6),
      cooldowns: {},
      reaction: "idle",
      reactionUntil: 0,
      shakeUntil: 0,
      pendingEvent: null,
      achievements: {},
      triggeredIds: [],
      ...emptyCounters(),
      productivityHistory: [],
      salaryHistory: [],

      careerId: "intern",
      careerXP: 0,
      suspicion: 10,
      gossipFeed: [],
      activeBoss: null,
      bossesDefeated: [],
      activeDisaster: null,
      braincellActive: false,
      braincellUntil: 0,
      shuffledHotkeys: null,
      shuffledUntil: 0,
      cosmeticsUnlocked: COSMETICS.filter((c) => c.unlock.kind === "starter").map((c) => c.id),
      cosmeticsEquipped: {},
      activeMinigame: null,
      minigameStats: {},
      runStats: emptyRunStats(),
      pawCursor: true,
      tickCount: 0,
      desktopCorruption: null,

      setHydrated: () => set({ hydrated: true }),

      startGame: (personalityId) =>
        set(() => ({
          started: true,
          gameOver: false,
          gameOverReason: undefined,
          endingId: null,
          personalityId,
          stats: withPersonalityStart(personalityId),
          day: 1,
          salary: 0,
          feed: [
            feedItem(
              PERSONALITY_BY_ID[personalityId]?.emoji ?? "🐈",
              `${PERSONALITY_BY_ID[personalityId]?.name ?? "A cat"} has clocked in. The vibes are immediately wrong.`,
              "neutral"
            ),
          ],
          slackFeed: freshSlackSeed(),
          emails: EMAIL_POOL.slice(0, 6),
          cooldowns: {},
          pendingEvent: null,
          reaction: "idle",
          reactionUntil: 0,
          shakeUntil: 0,
          triggeredIds: [],
          ...emptyCounters(),
          productivityHistory: [],
          salaryHistory: [{ day: 1, salary: 0, happiness: 60 }],
          careerId: "intern",
          careerXP: 0,
          suspicion: 10,
          gossipFeed: [],
          activeBoss: null,
          bossesDefeated: [],
          activeDisaster: null,
          braincellActive: false,
          braincellUntil: 0,
          shuffledHotkeys: null,
          shuffledUntil: 0,
          activeMinigame: null,
          minigameStats: {},
          runStats: emptyRunStats(),
          tickCount: 0,
          desktopCorruption: null,
        })),

      newRun: () => {
        const cur = get();
        set({
          started: false,
          gameOver: false,
          gameOverReason: undefined,
          endingId: null,
          pendingEvent: null,
          activeBoss: null,
          activeDisaster: null,
          activeMinigame: null,
          desktopCorruption: null,
          runId: cur.runId + 1,
        });
      },

      reset: () =>
        set(() => ({
          hydrated: true,
          started: false,
          gameOver: false,
          gameOverReason: undefined,
          endingId: null,
          personalityId: null,
          stats: { ...DEFAULT_STATS },
          day: 1,
          salary: 0,
          runId: 1,
          feed: [],
          slackFeed: freshSlackSeed(),
          emails: EMAIL_POOL.slice(0, 6),
          cooldowns: {},
          pendingEvent: null,
          reaction: "idle",
          reactionUntil: 0,
          shakeUntil: 0,
          achievements: {},
          triggeredIds: [],
          ...emptyCounters(),
          productivityHistory: [],
          salaryHistory: [],
          careerId: "intern",
          careerXP: 0,
          suspicion: 10,
          gossipFeed: [],
          activeBoss: null,
          bossesDefeated: [],
          activeDisaster: null,
          braincellActive: false,
          braincellUntil: 0,
          shuffledHotkeys: null,
          shuffledUntil: 0,
          cosmeticsUnlocked: COSMETICS.filter((c) => c.unlock.kind === "starter").map((c) => c.id),
          cosmeticsEquipped: {},
          activeMinigame: null,
          minigameStats: {},
          runStats: emptyRunStats(),
          tickCount: 0,
          desktopCorruption: null,
        })),

      tick: () => {
        const s = get();
        if (!s.started || s.gameOver || s.pendingEvent || s.activeMinigame) return;

        const now = Date.now();
        const personality = s.personalityId ? PERSONALITY_BY_ID[s.personalityId] : undefined;
        const career = CAREERS[s.careerId];
        const disaster = s.activeDisaster ? DISASTERS[s.activeDisaster.id] : undefined;
        const boss = s.activeBoss ? BOSSES[s.activeBoss.bossId] : undefined;

        const m = personality?.driftMul ?? {};
        const cm = career?.driftMul ?? {};
        const dm = disaster?.driftMul ?? {};
        const bm = boss?.driftMul ?? {};

        const mul = (k: keyof Stats) =>
          (m[k] ?? 1) * (cm[k] ?? 1) * (dm[k] ?? 1) * (bm[k] ?? 1);

        const drift: Partial<Stats> = {
          stress: 0.18 * mul("stress"),
          hunger: 0.32 * mul("hunger"),
          sleepiness: 0.24 * mul("sleepiness"),
          zoomies: 0.4 * mul("zoomies"),
          corporateLoyalty: -0.05 * mul("corporateLoyalty"),
          orangeCatIntelligence: -0.02 * mul("orangeCatIntelligence"),
        };

        const nextStats = applyDeltas(s.stats, drift);

        // braincell expiration
        let braincellActive = s.braincellActive;
        let feed = s.feed;
        if (braincellActive && now > s.braincellUntil) {
          braincellActive = false;
          feed = [feedItem("✨", pickBraincellLostLine(), "neutral"), ...feed].slice(0, MAX_FEED);
        }

        // shuffled-keys expiration
        let shuffledHotkeys = s.shuffledHotkeys;
        if (shuffledHotkeys && now > s.shuffledUntil) {
          shuffledHotkeys = null;
          feed = [feedItem("⌨️", "the keys settle back into place. for now.", "neutral"), ...feed].slice(0, MAX_FEED);
        }

        // disaster expiration
        let activeDisaster = s.activeDisaster;
        let disasterCleared = false;
        if (activeDisaster && now > activeDisaster.endsAt) {
          const def = DISASTERS[activeDisaster.id];
          feed = [feedItem(def.emoji, `${def.title} has passed. for now.`, "neutral"), ...feed].slice(0, MAX_FEED);
          activeDisaster = null;
          disasterCleared = true;
        }

        // boss tick — handle ability cycle
        let activeBoss = s.activeBoss;
        if (activeBoss) {
          // resolve pending ability if it's time
          if (activeBoss.pendingAbility && now >= activeBoss.pendingAbility.landsAt) {
            const def = ABILITIES[activeBoss.pendingAbility.id];
            const after = applyDeltas(nextStats, def.effect);
            // overwrite nextStats by mutating below
            Object.assign(nextStats, after);
            const bossDef = BOSSES[activeBoss.bossId];
            feed = [feedItem(bossDef.emoji, `${bossDef.name}: ${def.label} → landed.`, "chaos"), ...feed].slice(0, MAX_FEED);
            const damage = 10;
            activeBoss = {
              ...activeBoss,
              pendingAbility: null,
              abilityCooldownUntil: now + bossDef.abilityCooldownMs,
              hp: activeBoss.hp - damage,
            };
            // shake
            set({ shakeUntil: now + 350 });
            if (activeBoss.hp <= 0) {
              // defeat handled later in this tick
            }
          } else if (!activeBoss.pendingAbility && now >= activeBoss.abilityCooldownUntil) {
            const bossDef = BOSSES[activeBoss.bossId];
            const aid = pick(bossDef.abilities);
            const ad = ABILITIES[aid];
            activeBoss = {
              ...activeBoss,
              pendingAbility: { id: aid, landsAt: now + ad.telegraphMs },
            };
            feed = [feedItem(bossDef.emoji, `${bossDef.name} winds up: ${ad.telegraph}`, "chaos"), ...feed].slice(0, MAX_FEED);
          }
        }

        // day advances every ~90 ticks
        const tickCount = s.tickCount + 1;
        const dayShouldBe = 1 + Math.floor(tickCount / 90);
        let day = s.day;
        let salary = s.salary;
        let salaryHistory = s.salaryHistory;
        if (dayShouldBe > s.day) {
          day = dayShouldBe;
          const basePay = 6000 + Math.floor(Math.random() * 4000);
          const pay = Math.floor(basePay * (career?.salaryMul ?? 1));
          salary = s.salary + pay;
          const happy = Math.max(
            0,
            100 - (nextStats.stress * 0.6 + (100 - nextStats.corporateLoyalty) * 0.4)
          );
          salaryHistory = [
            ...s.salaryHistory,
            { day, salary, happiness: Math.round(happy) },
          ].slice(-MAX_HIST);
          feed = [
            feedItem("🌅", `Day ${day}. Direct deposit cleared (+$${pay.toLocaleString()}). You bought a $19 oat latte. Worth it.`, "good"),
            ...feed,
          ].slice(0, MAX_FEED);
        }

        const prod = Math.max(0, 100 - (nextStats.zoomies * 0.4 + nextStats.stress * 0.5));
        const perceived = Math.min(100, 60 + nextStats.corporateLoyalty * 0.4 + Math.random() * 10);
        const productivityHistory = [
          ...s.productivityHistory,
          { t: tickCount, productivity: Math.round(prod), perceived: Math.round(perceived) },
        ].slice(-MAX_HIST);

        let reaction = s.reaction;
        if (now > s.reactionUntil && reaction !== "idle") reaction = "idle";

        // peak burnout track
        const bo = burnout(nextStats);
        const peakBurnout = Math.max(s.runStats.peakBurnout, bo);
        const runStats = peakBurnout !== s.runStats.peakBurnout
          ? { ...s.runStats, peakBurnout }
          : s.runStats;

        // sanity FX — small jitter at high burnout via shakeUntil pulses
        let shakeUntil = s.shakeUntil;
        if (bo > 80 && Math.random() < 0.06) shakeUntil = now + 200;

        const triggeredIds = disasterCleared
          ? [...new Set([...s.triggeredIds, "disaster-cleared"])]
          : s.triggeredIds;
        set({
          ...s,
          stats: nextStats,
          day,
          salary,
          salaryHistory,
          feed,
          productivityHistory,
          reaction,
          braincellActive,
          shuffledHotkeys,
          activeDisaster,
          activeBoss,
          tickCount,
          runStats,
          shakeUntil,
          triggeredIds,
        });

        // post-set: check boss defeat
        if (activeBoss && activeBoss.hp <= 0) {
          get().endBoss(true);
        }

        // ---- spawn rolls ----
        // game over check
        const go = isGameOver(nextStats);
        if (go.over) {
          const inBossFight = !!activeBoss;
          const trigger = nextStats.stress >= 100 ? "stress" : nextStats.corporateLoyalty <= 0 ? "loyalty" : "hunger";
          const ending = pickEnding({
            stats: nextStats,
            day,
            salary,
            careerId: s.careerId,
            careerXP: s.careerXP,
            bossesDefeatedCount: s.bossesDefeated.length,
            inBossFight,
            trigger,
          });
          set({ gameOver: true, gameOverReason: go.reason, endingId: ending });
          return;
        }

        const rateMul = disaster?.eventRateMul ?? 1;

        // random event roll (slightly less common if boss active)
        if (!activeBoss && !s.activeMinigame && Math.random() < 0.025 * rateMul) {
          get().fireRandomEvent();
        }
        // slack drip
        if (Math.random() < 0.05 * rateMul) get().pushSlack();
        // email drip
        if (Math.random() < 0.02 * rateMul) get().pushEmail();

        // V2: gossip drip every ~25s
        if (tickCount % 25 === 0 && Math.random() < 0.7) get().pushGossip();

        // V2: boss roll every ~150 ticks
        if (!activeBoss && !activeDisaster && tickCount > 30 && tickCount % 150 === 0 && Math.random() < 0.6) {
          get().spawnBoss();
        }

        // V2: disaster roll every ~120 ticks
        if (!activeBoss && !activeDisaster && tickCount > 45 && tickCount % 120 === 0 && Math.random() < 0.5) {
          get().spawnDisaster();
        }

        // V2: braincell hotkey shuffle (orange only) every ~40s, 25% chance
        const isOrange = s.personalityId === "orange" || s.braincellActive;
        if (isOrange && !shuffledHotkeys && tickCount % 40 === 0 && Math.random() < 0.25) {
          get().shuffleKeys();
        }

        // V2: desktop corruption every ~180s, 30%
        if (tickCount > 60 && tickCount % 180 === 0 && Math.random() < 0.3 && !s.desktopCorruption) {
          get().triggerDesktopCorruption();
        }

        // V2: career XP small drip on day change handled above; check promotion threshold
        const careerDef = CAREERS[s.careerId];
        if (careerDef.xpToNext && s.careerXP >= careerDef.xpToNext) {
          // queue promotion event
          if (!s.pendingEvent && !s.activeBoss && Math.random() < 0.5) {
            const promo = RANDOM_EVENTS.find((e) => e.id === "promotion-offer");
            if (promo) set({ pendingEvent: promo });
          }
        }

        // V2: PIP at high suspicion
        if (s.suspicion >= 100 && !s.pendingEvent) {
          const pip = RANDOM_EVENTS.find((e) => e.id === "pip-warning");
          if (pip) {
            set({ pendingEvent: pip, suspicion: 60 });
          }
        }

        evaluateAchievements(set, get);
      },

      takeAction: (actionId) => {
        const s = get();
        if (s.gameOver || !s.started || s.pendingEvent || s.activeMinigame) return;
        const a = ACTIONS_BY_ID[actionId];
        if (!a) return;
        const now = Date.now();
        if ((s.cooldowns[actionId] ?? 0) > now) return;

        // braincell wrapper: orange OR active braincell event can fake-fail
        const isOrange = s.personalityId === "orange";
        if (isOrange && !s.braincellActive) {
          const r = maybeFakeFail();
          if (r.failed) {
            set({
              cooldowns: { ...s.cooldowns, [actionId]: now + Math.floor(a.cooldownMs * 0.5) },
              feed: [
                feedItem(a.emoji, `${a.label}… ${r.flavor}`, "chaos"),
                ...s.feed,
              ].slice(0, MAX_FEED),
              stats: applyDeltas(s.stats, { stress: +2 }),
            });
            get().triggerReaction("surprised", 1200);
            return;
          }
        }

        const nextStats = applyDeltas(s.stats, a.deltas);
        const counters = {
          actionsTaken: {
            ...s.actionsTaken,
            [actionId]: (s.actionsTaken[actionId] ?? 0) + 1,
          },
          totalActions: s.totalActions + 1,
          outagesCaused: s.outagesCaused + (actionId === "cause-outage" ? 1 : 0),
          meowsAtManager: s.meowsAtManager + (actionId === "meow-manager" ? 1 : 0),
          napsTaken: s.napsTaken + (actionId === "sleep-meeting" ? 1 : 0),
        };

        const flavor = pick(a.flavorTexts);
        const tone: FeedItem["tone"] =
          (a.deltas.corporateLoyalty ?? 0) < -5
            ? "bad"
            : (a.deltas.stress ?? 0) < 0
            ? "good"
            : a.shake
            ? "chaos"
            : "neutral";

        // boss damage from action
        let activeBoss = s.activeBoss;
        if (activeBoss) {
          const bossDef = BOSSES[activeBoss.bossId];
          const bonus = bossDef.weakTo?.[actionId] ?? 4; // small base damage too
          activeBoss = { ...activeBoss, hp: activeBoss.hp - bonus };
        }

        // small career XP per action
        const careerXP = s.careerXP + 1;

        set({
          stats: nextStats,
          cooldowns: { ...s.cooldowns, [actionId]: now + a.cooldownMs },
          ...counters,
          feed: [
            { id: crypto.randomUUID(), ts: now, emoji: a.emoji, text: `${a.label}. ${flavor}`, tone },
            ...s.feed,
          ].slice(0, MAX_FEED),
          activeBoss,
          careerXP,
        });

        if (a.reaction) get().triggerReaction(a.reaction, 1800);
        if (a.shake) get().triggerShake(450);

        // boss defeat check
        if (activeBoss && activeBoss.hp <= 0) {
          get().endBoss(true);
        }

        const go = isGameOver(nextStats);
        if (go.over) {
          const trigger = nextStats.stress >= 100 ? "stress" : nextStats.corporateLoyalty <= 0 ? "loyalty" : "hunger";
          const ending = pickEnding({
            stats: nextStats,
            day: s.day,
            salary: s.salary,
            careerId: s.careerId,
            careerXP,
            bossesDefeatedCount: s.bossesDefeated.length,
            inBossFight: !!s.activeBoss,
            trigger,
          });
          set({ gameOver: true, gameOverReason: go.reason, endingId: ending });
          return;
        }

        if (a.consequence && Math.random() < a.consequence) {
          setTimeout(() => get().fireRandomEvent(), 600);
        }

        evaluateAchievements(set, get);
      },

      fireRandomEvent: () => {
        const s = get();
        if (s.gameOver || s.pendingEvent || !s.started || s.activeMinigame) return;
        // Filter by personality & career
        const pool = RANDOM_EVENTS.filter((e) => {
          if (e.personalities && (!s.personalityId || !e.personalities.includes(s.personalityId))) return false;
          if (e.careers && !e.careers.includes(s.careerId)) return false;
          return true;
        });
        const ev = weightedPick(pool);

        if (ev.minigame) {
          // pop the event message in feed, then trigger the minigame
          set({
            feed: [
              feedItem(ev.emoji, `${ev.title} — ${ev.message}`, "chaos"),
              ...s.feed,
            ].slice(0, MAX_FEED),
          });
          get().startMinigame(ev.minigame as MinigameId);
          return;
        }

        if (ev.choices && ev.choices.length > 0) {
          set({ pendingEvent: ev });
        } else {
          const nextStats = ev.deltas ? applyDeltas(s.stats, ev.deltas) : s.stats;
          set({
            stats: nextStats,
            feed: [
              { id: crypto.randomUUID(), ts: Date.now(), emoji: ev.emoji, text: `${ev.title} — ${ev.message}`, tone: (ev.shake ? "chaos" : "neutral") as FeedItem["tone"] },
              ...s.feed,
            ].slice(0, MAX_FEED),
          });
          if (ev.reaction) get().triggerReaction(ev.reaction, 1600);
          if (ev.shake) get().triggerShake(450);
          const go = isGameOver(nextStats);
          if (go.over) {
            const trigger = nextStats.stress >= 100 ? "stress" : nextStats.corporateLoyalty <= 0 ? "loyalty" : "hunger";
            const ending = pickEnding({
              stats: nextStats,
              day: s.day,
              salary: s.salary,
              careerId: s.careerId,
              careerXP: s.careerXP,
              bossesDefeatedCount: s.bossesDefeated.length,
              trigger,
            });
            set({ gameOver: true, gameOverReason: go.reason, endingId: ending });
          }
          evaluateAchievements(set, get);
        }
      },

      resolveEvent: (choice) => {
        const s = get();
        const ev = s.pendingEvent;
        if (!ev) return;
        let nextStats = s.stats;
        if (ev.deltas) nextStats = applyDeltas(nextStats, ev.deltas);
        if (choice?.deltas) nextStats = applyDeltas(nextStats, choice.deltas);
        const triggered = [...s.triggeredIds];
        if (choice?.unlock) triggered.push(choice.unlock);

        // side effects
        if (choice?.side === "promote") {
          setTimeout(() => get().promote(), 50);
        } else if (choice?.side === "demote") {
          setTimeout(() => get().demote(), 50);
        } else if (choice?.side === "career-xp") {
          set({ careerXP: s.careerXP + (Number(choice.sideValue) || 10) });
        } else if (choice?.side === "braincell") {
          setTimeout(() => get().startBraincell(Number(choice.sideValue) || 30), 50);
        }

        set({
          stats: nextStats,
          pendingEvent: null,
          triggeredIds: triggered,
          feed: [
            {
              id: crypto.randomUUID(),
              ts: Date.now(),
              emoji: choice?.emoji ?? ev.emoji,
              text: choice
                ? `${ev.title} → ${choice.label}. ${choice.flavor ?? ""}`.trim()
                : `${ev.title} — ${ev.message}`,
              tone: (ev.shake ? "chaos" : "neutral") as FeedItem["tone"],
            },
            ...s.feed,
          ].slice(0, MAX_FEED),
        });
        if (ev.reaction) get().triggerReaction(ev.reaction, 1600);
        if (ev.shake) get().triggerShake(450);
        const go = isGameOver(nextStats);
        if (go.over) {
          const trigger = nextStats.stress >= 100 ? "stress" : nextStats.corporateLoyalty <= 0 ? "loyalty" : "hunger";
          const ending = pickEnding({
            stats: nextStats,
            day: s.day,
            salary: s.salary,
            careerId: s.careerId,
            careerXP: s.careerXP,
            bossesDefeatedCount: s.bossesDefeated.length,
            trigger,
          });
          set({ gameOver: true, gameOverReason: go.reason, endingId: ending });
        }
        evaluateAchievements(set, get);
      },

      dismissEvent: () => set({ pendingEvent: null }),

      pushSlack: () => {
        const s = get();
        const m = pick(SLACK_POOL);
        const u = SLACK_USERS.find((u) => u.user === m.user);
        set({
          slackFeed: [
            {
              id: crypto.randomUUID(),
              ts: Date.now(),
              user: m.user,
              avatar: u?.avatar ?? "🙂",
              channel: m.channel,
              text: m.text,
            },
            ...s.slackFeed,
          ].slice(0, MAX_SLACK),
        });
      },

      pushEmail: () => {
        const s = get();
        const e = pick(EMAIL_POOL);
        set({ emails: [{ ...e, unread: true }, ...s.emails].slice(0, 30) });
      },

      triggerReaction: (r, ms = 1400) =>
        set({ reaction: r, reactionUntil: Date.now() + ms }),

      triggerShake: (ms = 400) => set({ shakeUntil: Date.now() + ms }),

      // ---- V2 actions ----

      spawnBoss: (forceId) => {
        const s = get();
        if (s.activeBoss) return;
        const id = forceId ?? pick(BOSS_LIST).id;
        const def = BOSSES[id];
        const enc: BossEncounter = {
          bossId: id,
          hp: def.hp,
          startedAt: Date.now(),
          abilityCooldownUntil: Date.now() + 3000,
          pendingAbility: null,
        };
        set({
          activeBoss: enc,
          feed: [feedItem(def.emoji, def.intro, "chaos"), ...s.feed].slice(0, MAX_FEED),
          shakeUntil: Date.now() + 350,
          reaction: "surprised",
          reactionUntil: Date.now() + 1800,
        });
      },

      damageBoss: (amount) => {
        const s = get();
        if (!s.activeBoss) return;
        set({ activeBoss: { ...s.activeBoss, hp: s.activeBoss.hp - amount } });
        if (s.activeBoss.hp - amount <= 0) get().endBoss(true);
      },

      resolveAbility: (id) => {
        const s = get();
        if (!s.activeBoss) return;
        const def = ABILITIES[id];
        set({ stats: applyDeltas(s.stats, def.effect) });
      },

      endBoss: (defeated) => {
        const s = get();
        if (!s.activeBoss) return;
        const def = BOSSES[s.activeBoss.bossId];
        if (defeated) {
          const newDefeated = s.bossesDefeated.includes(def.id)
            ? s.bossesDefeated
            : [...s.bossesDefeated, def.id];
          set({
            activeBoss: null,
            bossesDefeated: newDefeated,
            salary: s.salary + def.reward.salary,
            careerXP: s.careerXP + def.reward.careerXP,
            feed: [feedItem(def.emoji, def.defeatLine, "good"), feedItem("🏆", `Boss defeated: ${def.name} (+$${def.reward.salary.toLocaleString()})`, "good"), ...s.feed].slice(0, MAX_FEED),
            runStats: { ...s.runStats, bossesBeaten: s.runStats.bossesBeaten + 1 },
          });
          if (def.reward.cosmetic) get().unlockCosmetic(def.reward.cosmetic);
          // achievement triggers
          set({
            triggeredIds: [
              ...new Set([
                ...get().triggeredIds,
                "boss-defeated",
                `boss-defeated-${def.id}`,
              ]),
            ],
          });
        } else {
          set({ activeBoss: null });
        }
        evaluateAchievements(set, get);
      },

      spawnDisaster: (forceId) => {
        const s = get();
        if (s.activeDisaster) return;
        const id = forceId ?? pick(DISASTER_LIST).id;
        const def = DISASTERS[id];
        const now = Date.now();
        set({
          activeDisaster: { id, startedAt: now, endsAt: now + def.durationMs },
          feed: [feedItem(def.emoji, `${def.title} — ${def.message}`, "chaos"), ...s.feed].slice(0, MAX_FEED),
          shakeUntil: now + 350,
        });
        if (def.minigame) get().startMinigame(def.minigame as MinigameId);
      },

      clearDisaster: () => {
        const s = get();
        set({
          activeDisaster: null,
          triggeredIds: [...new Set([...s.triggeredIds, "disaster-cleared"])],
        });
        evaluateAchievements(set, get);
      },

      pushGossip: (forced) => {
        const s = get();
        const g = generateGossip();
        const newSuspicion = Math.min(100, s.suspicion + g.suspicion);
        const nextStats = applyDeltas(s.stats, {
          corporateLoyalty: g.loyalty,
          stress: g.stress,
        });
        set({
          gossipFeed: [g, ...s.gossipFeed].slice(0, MAX_GOSSIP),
          suspicion: newSuspicion,
          stats: nextStats,
        });
        if (forced) get().triggerReaction("surprised", 1000);
      },

      denyGossip: (id) => {
        const s = get();
        const g = s.gossipFeed.find((x) => x.id === id);
        if (!g) return;
        const totalGossipDenied = s.runStats.totalGossipDenied + 1;
        const triggered = totalGossipDenied >= 5
          ? [...new Set([...s.triggeredIds, "gossip-5"])]
          : s.triggeredIds;
        set({
          gossipFeed: s.gossipFeed.filter((x) => x.id !== id),
          suspicion: Math.max(0, s.suspicion - 8),
          stats: applyDeltas(s.stats, { stress: +4 }),
          runStats: { ...s.runStats, totalGossipDenied },
          triggeredIds: triggered,
        });
        evaluateAchievements(set, get);
      },

      setCareer: (id) => {
        const s = get();
        const def = CAREERS[id];
        set({
          careerId: id,
          careerXP: 0,
          feed: [feedItem(def.emoji, `Career change: ${def.name}.`, "neutral"), ...s.feed].slice(0, MAX_FEED),
          triggeredIds: [...new Set([...s.triggeredIds, `career-${id}`])],
        });
        // career-tied cosmetics
        for (const c of COSMETICS) {
          if (c.unlock.kind === "career" && c.unlock.value === id) get().unlockCosmetic(c.id);
        }
        evaluateAchievements(set, get);
      },

      awardCareerXP: (amount) => {
        const s = get();
        set({ careerXP: s.careerXP + amount });
      },

      promote: () => {
        const s = get();
        const def = CAREERS[s.careerId];
        const next = def.promotesTo && def.promotesTo.length > 0 ? pick(def.promotesTo) : null;
        if (!next) {
          set({ feed: [feedItem("🏔️", "you're at the top. there's only the void up here.", "neutral"), ...s.feed].slice(0, MAX_FEED) });
          return;
        }
        get().setCareer(next);
      },

      demote: (id = "street-cat") => {
        get().setCareer(id);
      },

      startMinigame: (id) => {
        const s = get();
        if (s.activeMinigame) return;
        set({
          activeMinigame: { id, startedAt: Date.now() },
          minigameStats: {
            ...s.minigameStats,
            [id]: {
              plays: (s.minigameStats[id]?.plays ?? 0) + 1,
              wins: s.minigameStats[id]?.wins ?? 0,
            },
          },
          runStats: { ...s.runStats, minigamesPlayed: s.runStats.minigamesPlayed + 1 },
        });
      },

      finishMinigame: (result) => {
        const s = get();
        if (!s.activeMinigame) return;
        const def = MINIGAMES[s.activeMinigame.id];
        const stat = s.minigameStats[s.activeMinigame.id] ?? { plays: 0, wins: 0 };
        const minigameStats = {
          ...s.minigameStats,
          [s.activeMinigame.id]: {
            plays: stat.plays,
            wins: stat.wins + (result.won ? 1 : 0),
          },
        };
        const r = result.won ? def.rewardOnWin : def.penaltyOnLose;
        const deltas: Partial<Stats> = {
          stress: r.stress,
          corporateLoyalty: r.corporateLoyalty,
          zoomies: (r as { zoomies?: number }).zoomies,
        };
        const nextStats = applyDeltas(s.stats, deltas);
        const careerXP = s.careerXP + (result.won ? ((r as { careerXP?: number }).careerXP ?? 0) : 0);
        set({
          activeMinigame: null,
          minigameStats,
          stats: nextStats,
          careerXP,
          runStats: { ...s.runStats, minigamesWon: s.runStats.minigamesWon + (result.won ? 1 : 0) },
          feed: [feedItem(def.emoji, `${def.title} → ${result.won ? "WIN" : "LOSE"}. ${r.feed ?? ""}`, result.won ? "good" : "bad"), ...s.feed].slice(0, MAX_FEED),
        });
        // minigame-count cosmetics
        const wins = Object.values(minigameStats).reduce((a, b) => a + b.wins, 0);
        for (const c of COSMETICS) {
          if (c.unlock.kind === "minigame" && wins >= Number(c.unlock.value)) get().unlockCosmetic(c.id);
        }
        if (result.won) {
          const triggers = new Set([...get().triggeredIds, "minigame-won"]);
          if (wins >= 5) triggers.add("minigame-vet");
          set({ triggeredIds: [...triggers] });
        }
        evaluateAchievements(set, get);
      },

      startBraincell: (durationSec = 30) => {
        const s = get();
        const ms = durationSec * 1000;
        set({
          braincellActive: true,
          braincellUntil: Date.now() + ms,
          feed: [feedItem("✨", pickBraincellArrivedLine(), "good"), ...s.feed].slice(0, MAX_FEED),
          triggeredIds: [...new Set([...s.triggeredIds, "braincell-triggered"])],
        });
        get().triggerReaction("smug", 2500);
        evaluateAchievements(set, get);
      },

      shuffleKeys: () => {
        const s = get();
        const map = shuffleHotkeys();
        set({
          shuffledHotkeys: map,
          shuffledUntil: Date.now() + 20000,
          feed: [feedItem("⌨️", pickShuffleFlavor(), "chaos"), ...s.feed].slice(0, MAX_FEED),
        });
      },

      unlockCosmetic: (id) => {
        const s = get();
        if (s.cosmeticsUnlocked.includes(id)) return;
        const c = COSMETICS_BY_ID[id];
        if (!c) return;
        set({
          cosmeticsUnlocked: [...s.cosmeticsUnlocked, id],
          feed: [feedItem(c.emoji, `Unlocked cosmetic: ${c.name}.`, "good"), ...s.feed].slice(0, MAX_FEED),
        });
        if (typeof window !== "undefined") {
          window.dispatchEvent(new CustomEvent("cc:cosmetic", {
            detail: { emoji: c.emoji, name: c.name },
          }));
        }
      },

      equipCosmetic: (slot, id) => {
        const s = get();
        const next = { ...s.cosmeticsEquipped };
        if (id === null) {
          delete next[slot];
        } else {
          next[slot] = id;
        }
        const equippedCount = Object.values(next).filter(Boolean).length;
        const triggered =
          equippedCount >= 3
            ? [...new Set([...s.triggeredIds, "equipped-three"])]
            : s.triggeredIds;
        set({ cosmeticsEquipped: next, triggeredIds: triggered });
        evaluateAchievements(set, get);
      },

      togglePawCursor: () => set((s) => ({ pawCursor: !s.pawCursor })),

      triggerDesktopCorruption: () => {
        const kinds: Array<"frozen-window" | "fake-alert" | "icon-glitch"> = [
          "frozen-window",
          "fake-alert",
          "icon-glitch",
        ];
        const kind = pick(kinds);
        set({
          desktopCorruption: { kind, until: Date.now() + 12000 },
          feed: [feedItem("🖥️", "Windows Cat 11 has stopped responding.", "chaos"), ...get().feed].slice(0, MAX_FEED),
        });
      },

      clearDesktopCorruption: () => set({ desktopCorruption: null }),

      voluntaryLogoff: () => {
        const s = get();
        const ending = pickEnding({
          stats: s.stats,
          day: s.day,
          salary: s.salary,
          careerId: s.careerId,
          careerXP: s.careerXP,
          bossesDefeatedCount: s.bossesDefeated.length,
          voluntaryLogoff: true,
        });
        set({
          gameOver: true,
          endingId: ending,
          gameOverReason: "You logged off. For real this time.",
        });
      },
    }),
    {
      name: "corporate-cat-v2",
      version: 2,
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({
        achievements: s.achievements,
        runId: s.runId,
        started: s.started,
        gameOver: s.gameOver,
        gameOverReason: s.gameOverReason,
        endingId: s.endingId,
        personalityId: s.personalityId,
        stats: s.stats,
        day: s.day,
        salary: s.salary,
        feed: s.feed.slice(0, 20),
        triggeredIds: s.triggeredIds,
        actionsTaken: s.actionsTaken,
        totalActions: s.totalActions,
        outagesCaused: s.outagesCaused,
        meowsAtManager: s.meowsAtManager,
        napsTaken: s.napsTaken,
        salaryHistory: s.salaryHistory,
        careerId: s.careerId,
        careerXP: s.careerXP,
        suspicion: s.suspicion,
        bossesDefeated: s.bossesDefeated,
        cosmeticsUnlocked: s.cosmeticsUnlocked,
        cosmeticsEquipped: s.cosmeticsEquipped,
        minigameStats: s.minigameStats,
        runStats: s.runStats,
        pawCursor: s.pawCursor,
        tickCount: s.tickCount,
        gossipFeed: s.gossipFeed.slice(0, 15),
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHydrated();
      },
    }
  )
);

function evaluateAchievements(
  set: (partial: Partial<GameState>) => void,
  get: () => GameState
) {
  const s = get();
  const ctx: AchievementCtx = {
    stats: s.stats,
    day: s.day,
    salary: s.salary,
    actionsTaken: s.actionsTaken,
    totalActions: s.totalActions,
    outagesCaused: s.outagesCaused,
    meowsAtManager: s.meowsAtManager,
    napsTaken: s.napsTaken,
    triggeredIds: new Set(s.triggeredIds),
  };
  let updated = { ...s.achievements };
  const newly: { id: string; emoji: string; title: string; description: string }[] = [];
  for (const a of ACHIEVEMENTS) {
    if (updated[a.id]) continue;
    if (a.predicate(ctx)) {
      updated[a.id] = Date.now();
      newly.push({ id: a.id, emoji: a.emoji, title: a.title, description: a.description });
    }
  }
  if (newly.length > 0) {
    set({ achievements: updated });
    // Unlock cosmetics tied to achievements
    for (const n of newly) {
      for (const c of COSMETICS) {
        if (c.unlock.kind === "achievement" && c.unlock.value === n.id) {
          get().unlockCosmetic(c.id);
        }
      }
    }
    if (typeof window !== "undefined") {
      for (const n of newly) {
        window.dispatchEvent(new CustomEvent("cc:achievement", { detail: n }));
      }
    }
  }
  // day-based cosmetics
  for (const c of COSMETICS) {
    if (c.unlock.kind === "day" && s.day >= Number(c.unlock.value) && !s.cosmeticsUnlocked.includes(c.id)) {
      get().unlockCosmetic(c.id);
    }
  }
}

export const PERSONALITY_LIST = PERSONALITIES;
