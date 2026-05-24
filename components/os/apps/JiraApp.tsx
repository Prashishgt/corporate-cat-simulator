"use client";
import { useMemo } from "react";

interface Ticket {
  id: string;
  title: string;
  type: "story" | "bug" | "spike" | "task";
  assignee: string;
}

const TICKET_POOL: Omit<Ticket, "id">[] = [
  { type: "spike", title: "investigate why the cat keeps closing tabs", assignee: "brad" },
  { type: "bug", title: "[P0] prod is just a cat emoji again", assignee: "ops-bot" },
  { type: "story", title: "as a user i want fewer notifications i want zero notifications", assignee: "priya" },
  { type: "task", title: "rename 'mission' to 'mission²' per CEO request", assignee: "intern" },
  { type: "bug", title: "the cat sat on the keyboard for 9 hours", assignee: "qa" },
  { type: "spike", title: "evaluate replacing the team with an LLM (again)", assignee: "dave" },
  { type: "story", title: "add 'unsubscribe' button. real one. not a fake one this time.", assignee: "marketing" },
  { type: "task", title: "respond to brad", assignee: "you" },
  { type: "bug", title: "404 page now shows a cat. customer support is overwhelmed.", assignee: "ops-bot" },
  { type: "spike", title: "do we still own the .com or did someone forget to renew", assignee: "legal" },
  { type: "story", title: "blockchain", assignee: "ceo" },
  { type: "task", title: "feed the cat", assignee: "unassigned" },
];

const TYPE_ICON: Record<Ticket["type"], string> = {
  story: "📗",
  bug: "🪲",
  spike: "📍",
  task: "✅",
};

export function JiraApp() {
  const tickets = useMemo<Ticket[]>(
    () => TICKET_POOL.map((t, i) => ({ ...t, id: `CAT-${100 + i}` })),
    []
  );

  const columns = {
    Backlog: tickets.slice(0, 5),
    "In Progress": tickets.slice(5, 9),
    Blocked: tickets.slice(9, 11),
    Done: tickets.slice(11),
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center gap-2 px-3 py-2 border-b border-white/5 text-xs">
        <span className="text-base">🪲</span>
        <span className="font-medium">CAT board · sprint 47</span>
        <span className="chip text-[10px] ml-auto">drag disabled by IT</span>
      </div>
      <div className="flex-1 min-h-0 grid grid-cols-4 gap-2 p-2">
        {Object.entries(columns).map(([col, items]) => (
          <div key={col} className="rounded-lg border border-white/5 bg-white/[0.02] p-2 flex flex-col min-h-0">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[10px] uppercase tracking-wider text-muted">{col}</span>
              <span className="text-[10px] font-mono text-muted">{items.length}</span>
            </div>
            <div className="flex-1 overflow-y-auto space-y-1.5 pr-1">
              {items.map((t) => (
                <div
                  key={t.id}
                  className="rounded-md border border-white/5 bg-white/[0.03] p-2 text-[11px] leading-snug hover:border-white/15 hover:bg-white/[0.05] cursor-not-allowed"
                  title="drag disabled by IT"
                >
                  <div className="flex items-center gap-1 text-muted font-mono text-[10px]">
                    <span>{TYPE_ICON[t.type]}</span>
                    <span>{t.id}</span>
                  </div>
                  <div className="mt-0.5">{t.title}</div>
                  <div className="mt-1 text-[10px] text-muted">@{t.assignee}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
