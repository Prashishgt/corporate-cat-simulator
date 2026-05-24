# Corporate Cat Simulator

> A cursed corporate life sim where you are a cat who has somehow been employed. Survive the meetings. Defeat the bosses. Escape with your dignity intact (you won't).

---

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Minimum screen width: 1280px. This is a corporate environment.

---

## What Is This

A browser-based idle/clicker game with a fake desktop OS. You play as a cat navigating the horrors of corporate life — Slack notifications, micromanaging bosses, mandatory fun, and the slow erosion of your sanity. The game tracks six stats, fires random events, and spirals into chaos the longer you play.

Pick a personality. Survive. Escape (or don't).

---

## Features

### V1 — The Office

- **6 stats**: Productivity, Stress, Sleepiness, Corporate Loyalty, Hunger, Zoomies
- **10 actions**: Sleep during meeting, Knock coffee off desk, Ignore Slack, Meow at manager, Sit on laptop, Steal someone's lunch, Take a bathroom break, Cause an outage, Pretend to work, Send a meeting as standup
- **17 weighted random events** with optional choices and stat consequences
- **14 achievements** tracked across a run
- **5 cat personalities**: Orange (braincell issues), Void (corporate drone), Persian (chronically tired), Gremlin (chaos agent), Black Cat (cursed by default)
- **Fake Slack and Email panels** with procedurally routed messages
- **Productivity and Salary charts** (Recharts)
- **Animated office stage** with floating cat avatar and reaction bubbles
- **localStorage persistence** — refreshing the page restores your run

### V2 — The Unhinged Expansion

- **Fake Desktop OS** — draggable, resizable, z-stacked windows; taskbar with Start menu; desktop icons; paw cursor toggle; random desktop corruption events (flickers, fake Windows dialogs, icon glitches)
- **10 windowed apps**: Slack, Email, Stats, Event Feed, Charts, Actions, Jira, Terminal, Careers, Cosmetics, Gossip, CONFIDENTIAL.docx
- **Boss Fight System** — 5 bosses (Micromanagement Mike, HR Karen, The CEO, Agile Evangelist, Productivity Consultant) with telegraphed abilities, HP bars, and defeat rewards
- **Office Gossip System** — procedural rumor generator, suspicion stat (0–100), Rumor Mill app with DENY buttons
- **Cat Career Paths** — 7 careers from Intern to Unemployed Street Cat, each with salary multipliers, stat drift modifiers, and exclusive events
- **Single Braincell Mode** (Orange cat) — 13% action fake-fail rate, shuffling hotkeys, typo-injected button labels, rare 30-second enlightenment event
- **Sanity / Burnout Visual FX** — SVG displacement filter, red vignette, hallucination ghosts, Zalgo text corruption in Slack messages, terminal existential crisis mode
- **Office Disasters** — 8 disasters (coffee machine explosion, internet outage, surprise audit, crypto presentation, AI replacement, mandatory retreat, motivational speaker, fire drill) with global drift modifiers and countdown banners
- **5 Minigames** — Standup Survival, Reconnect Prod, Avoid Eye Contact, Typing Speed, Stealth Snack Theft
- **17 Cosmetics** across 4 slots (hat, neck, face, accessory) — unlocked via achievements, boss defeats, minigame wins, and endings
- **8 Endings** with animated sequences, tier ratings (S/A/B/C/F), run statistics, and cosmetic unlocks

---

## Tech Stack

| Layer | Library |
|---|---|
| Framework | Next.js 15 (App Router) |
| UI | React 19, TypeScript |
| Styling | Tailwind CSS v3 with custom design tokens |
| Animation | Framer Motion 11 |
| State | Zustand 5 with persist middleware |
| Charts | Recharts 2 |
| Toasts | Sonner |
| Icons | lucide-react |
| Primitives | Radix UI (via shadcn/ui pattern) |

---

## Architecture

### Game State

All game state lives in one Zustand store (`useGame`) with localStorage persistence (`corporate-cat-v2`). The 1-second tick drives all passive drift, boss ability resolution, disaster countdowns, and gossip/boss spawn rolls.

Drift is multiplicative: `personality.driftMul × career.driftMul × disaster.driftMul × boss.driftMul` composes cleanly per stat.

### Window Manager

`useWM` is a separate non-persisted Zustand store. Windows are opened by `appId` against a central app registry (`lib/wm/apps.tsx`). Dragging uses Framer Motion's `drag` prop — position is only committed to the store on `onDragEnd`, not per-pixel.

### App Registry

All apps are defined in `APPS` (`lib/wm/apps.tsx`): `{ appId, title, icon, defaultBounds, singleton, onDesktop, render() }`. Taskbar, desktop icons, and Start menu all read this registry. Adding a new app = add one entry.

### Catalog Pattern

Game data (actions, events, bosses, careers, cosmetics, disasters, minigames, endings) are typed constant arrays/records exported from `lib/game/`. The store and components consume these — no data is inline in components.

---

## Keyboard Shortcuts

| Key | Action |
|---|---|
| `1`–`0` | Trigger game actions (may be shuffled if braincell is offline) |
| `Escape` | Dismiss event popup (if no choices required) |
| `Win` / `Cmd` | Open / close Start menu |

---

## Project Structure

```
app/                    Next.js app router entry
components/
  os/                   Desktop OS shell (Window, Taskbar, etc.)
    apps/               Windowed app components
  game/                 Game overlays (Boss, Disaster, Endings, Minigames)
    minigames/          Five minigame components
  fx/                   Sanity visual effects
  ui/                   shadcn/ui primitives
lib/
  game/                 All game logic and data catalogs
  wm/                   Window manager store + app registry
  fx/                   Text corruption utilities
  os/                   Terminal command dispatcher
hooks/                  useGameLoop, useKeyboardShortcuts
```

---

## Build

```bash
npm run build
```

First load JS: ~330KB. No backend. Pure client. No audio (by design).

---

*Made by a cat who has definitely read the employee handbook and has several thoughts about it.*
