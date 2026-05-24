export interface EmailMsg {
  from: string;
  subject: string;
  preview: string;
  unread?: boolean;
  starred?: boolean;
}

export const EMAIL_POOL: EmailMsg[] = [
  {
    from: "noreply@workday",
    subject: "ACTION REQUIRED: Complete your 2024 Compliance Training",
    preview: "Estimated time: 4 hours. Due: yesterday.",
    unread: true,
  },
  {
    from: "linkedin",
    subject: "5 people viewed your profile this week",
    preview: "Including a recruiter from a company you'd never join.",
    unread: true,
  },
  {
    from: "ceo@company",
    subject: "🚀 Q3 Vision: A Note From Your Founder",
    preview: "It is 2,400 words. There is a poem in the middle.",
    unread: true,
    starred: true,
  },
  {
    from: "facilities",
    subject: "Microwave incident — kitchen closed",
    preview: "Who put a fork in there. Be honest.",
    unread: true,
  },
  {
    from: "calendly",
    subject: "New booking: vendor demo — 'AI for HR'",
    preview: "30 minutes. Tomorrow. Mandatory enthusiasm.",
  },
  {
    from: "ops@statuspage",
    subject: "[RESOLVED] prod-us-east1: degraded",
    preview: "Cause: a cat walked on Enter. RCA attached.",
  },
  {
    from: "snack.committee",
    subject: "RE: RE: RE: kombucha flavor poll",
    preview: "We are at 47 replies. We have not picked a flavor.",
  },
  {
    from: "brad.from.platform",
    subject: "fwd: fwd: fwd: meme",
    preview: "(no body)",
  },
  {
    from: "people-ops",
    subject: "Friendly reminder: please update your pronouns AND your timesheet",
    preview: "We mean it about the timesheet.",
    unread: true,
  },
  {
    from: "amazon",
    subject: "Your order of '47 Laser Pointers' has shipped",
    preview: "Delivery: 2-day. Recipient: you. Reason: unknown.",
  },
];
