"use client";
import type { ReactNode } from "react";
import type { WindowBounds } from "./store";

import { SlackPanel } from "@/components/game/SlackPanel";
import { EmailPanel } from "@/components/game/EmailPanel";
import { StatPanel } from "@/components/game/StatPanel";
import { EventFeed } from "@/components/game/EventFeed";
import { ProductivityChart, SalaryHappinessChart } from "@/components/game/Charts";
import { ActionGrid } from "@/components/game/ActionGrid";
import { JiraApp } from "@/components/os/apps/JiraApp";
import { TerminalApp } from "@/components/os/apps/TerminalApp";
import { CareersApp } from "@/components/os/apps/CareersApp";
import { CosmeticsApp } from "@/components/os/apps/CosmeticsApp";
import { GossipApp } from "@/components/os/apps/GossipApp";
import { ConfidentialApp } from "@/components/os/apps/ConfidentialApp";

export interface AppDef {
  id: string;
  title: string;
  icon: string;
  singleton?: boolean;
  defaultBounds?: Partial<WindowBounds>;
  render: () => ReactNode;
  /** Whether the icon shows on the desktop. */
  onDesktop?: boolean;
}

export const APPS: AppDef[] = [
  {
    id: "slack",
    title: "Slack — slack-corp",
    icon: "💬",
    singleton: true,
    defaultBounds: { w: 360, h: 460, x: 40, y: 50 },
    onDesktop: true,
    render: () => <div className="h-full p-3"><SlackPanel /></div>,
  },
  {
    id: "email",
    title: "Inbox",
    icon: "📨",
    singleton: true,
    defaultBounds: { w: 380, h: 420, x: 80, y: 110 },
    onDesktop: true,
    render: () => <div className="h-full p-3"><EmailPanel /></div>,
  },
  {
    id: "stats",
    title: "Vital Stats — Workday™",
    icon: "📊",
    singleton: true,
    defaultBounds: { w: 320, h: 540, x: 980, y: 50 },
    onDesktop: true,
    render: () => <div className="h-full p-3 overflow-auto"><StatPanel /></div>,
  },
  {
    id: "feed",
    title: "Live Feed",
    icon: "📰",
    singleton: true,
    defaultBounds: { w: 420, h: 280, x: 380, y: 380 },
    onDesktop: true,
    render: () => <div className="h-full p-3"><EventFeed /></div>,
  },
  {
    id: "charts",
    title: "Analytics™",
    icon: "📈",
    singleton: true,
    defaultBounds: { w: 380, h: 380, x: 600, y: 90 },
    onDesktop: true,
    render: () => (
      <div className="h-full p-3 space-y-3 overflow-auto">
        <ProductivityChart />
        <SalaryHappinessChart />
      </div>
    ),
  },
  {
    id: "actions",
    title: "Cat Actions",
    icon: "🐾",
    singleton: true,
    defaultBounds: { w: 460, h: 360, x: 420, y: 130 },
    onDesktop: true,
    render: () => <div className="h-full p-3 overflow-auto"><ActionGrid /></div>,
  },
  {
    id: "jira",
    title: "Jira — sprint 47",
    icon: "🪲",
    singleton: true,
    defaultBounds: { w: 700, h: 440, x: 220, y: 90 },
    onDesktop: true,
    render: () => <JiraApp />,
  },
  {
    id: "terminal",
    title: "Terminal — bash",
    icon: "⌨️",
    singleton: true,
    defaultBounds: { w: 540, h: 360, x: 260, y: 200 },
    onDesktop: true,
    render: () => <TerminalApp />,
  },
  {
    id: "careers",
    title: "Career Path",
    icon: "🧗",
    singleton: true,
    defaultBounds: { w: 520, h: 380, x: 280, y: 120 },
    onDesktop: true,
    render: () => <CareersApp />,
  },
  {
    id: "cosmetics",
    title: "Wardrobe™",
    icon: "🧢",
    singleton: true,
    defaultBounds: { w: 520, h: 420, x: 320, y: 140 },
    onDesktop: true,
    render: () => <CosmeticsApp />,
  },
  {
    id: "gossip",
    title: "Rumor Mill",
    icon: "🗣️",
    singleton: true,
    defaultBounds: { w: 420, h: 400, x: 360, y: 160 },
    onDesktop: true,
    render: () => <GossipApp />,
  },
  {
    id: "confidential",
    title: "CONFIDENTIAL.docx",
    icon: "📄",
    singleton: true,
    defaultBounds: { w: 500, h: 400, x: 400, y: 180 },
    onDesktop: true,
    render: () => <ConfidentialApp />,
  },
];

export const APPS_BY_ID: Record<string, AppDef> = Object.fromEntries(
  APPS.map((a) => [a.id, a])
);
