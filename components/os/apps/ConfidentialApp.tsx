"use client";

const MEMOS = [
  {
    title: "MEMO: Re: The Cat",
    body: `From: people-ops
To: leadership@
Subject: situation update

It has come to our attention that an orange cat has been logged into the system as 'staff'. Termination is complicated because the cat has, on paper, met all OKRs for Q2. Please advise.`,
  },
  {
    title: "MEMO: Coffee Machine Incident #14",
    body: `IT has determined the most recent incident was caused by 'a cat'. The cat has been issued a written warning. The written warning was eaten by the cat.`,
  },
  {
    title: "MEMO: 'Family' Language",
    body: `Going forward, please refrain from using the phrase 'we're a family here' in slack, email, all-hands, or 1:1s. Per Legal. We're a 'team-shaped collaboration unit'. Thank you.`,
  },
  {
    title: "MEMO: Layoffs (DRAFT — DO NOT SEND)",
    body: `Hi all,

It is with mixed emotions that I must announce a strategic realignment. Approximately ████ percent of you will be impacted. We are doing this because [REASON TBD by comms]. Please do not retaliate on Glassdoor.

With love,
Leadership`,
  },
];

export function ConfidentialApp() {
  return (
    <div className="h-full overflow-y-auto p-4 font-mono text-[11.5px] leading-[1.55] text-ink/90 space-y-4">
      <div className="text-[10px] uppercase tracking-[0.2em] text-danger border border-danger/30 bg-danger/10 rounded px-2 py-1 inline-block">
        CONFIDENTIAL — DO NOT FORWARD
      </div>
      {MEMOS.map((m, i) => (
        <article key={i} className="rounded-lg border border-white/5 bg-white/[0.02] p-3">
          <h2 className="text-[12px] font-semibold mb-1.5 text-ink">{m.title}</h2>
          <pre className="whitespace-pre-wrap text-[11px] text-ink/85 font-mono leading-relaxed">{m.body}</pre>
        </article>
      ))}
      <div className="text-[10px] text-muted italic">— end of unsanctioned access —</div>
    </div>
  );
}
