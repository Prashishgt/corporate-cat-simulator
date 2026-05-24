export interface SlackMsg {
  user: string;
  avatar: string;
  channel: string;
  text: string;
}

export const SLACK_USERS = [
  { user: "brad.from.platform", avatar: "🧔" },
  { user: "karen.peopleops", avatar: "🧑‍💼" },
  { user: "the.intern", avatar: "🧑‍🎓" },
  { user: "ceo", avatar: "🦸" },
  { user: "designer.priya", avatar: "🧑‍🎨" },
  { user: "ops.bot", avatar: "🤖" },
  { user: "manager.dave", avatar: "🧑‍💼" },
  { user: "qa.jess", avatar: "🧪" },
];

export const SLACK_POOL: Omit<SlackMsg, "avatar">[] = [
  { user: "brad.from.platform", channel: "#general", text: "hey quick q" },
  { user: "manager.dave", channel: "DM", text: "got a sec? just a quick sync 🙂" },
  { user: "karen.peopleops", channel: "#wellness", text: "Reminder: mindfulness session at 3pm 🧘" },
  { user: "the.intern", channel: "DM", text: "sorry to bother — how do i deploy" },
  { user: "ceo", channel: "#announcements", text: "we're a family here ❤️" },
  { user: "designer.priya", channel: "#design", text: "can someone review this 47-frame Figma file 🥺" },
  { user: "ops.bot", channel: "#incidents", text: "🚨 PagerDuty: prod p95 latency exceeded 9000ms" },
  { user: "manager.dave", channel: "DM", text: "circling back on the thing" },
  { user: "qa.jess", channel: "#bugs", text: "reopening this. it's worse than before" },
  { user: "brad.from.platform", channel: "#eng", text: "ship it 🚢" },
  { user: "ceo", channel: "#announcements", text: "🧵 a thread on grit" },
  { user: "karen.peopleops", channel: "DM", text: "do you have 15 min for a quick chat about workplace energy" },
  { user: "the.intern", channel: "#random", text: "what does ETA mean" },
  { user: "ops.bot", channel: "#incidents", text: "rollback initiated. rollback failed. rollback rolled forward." },
  { user: "manager.dave", channel: "#standup", text: "any blockers" },
  { user: "designer.priya", channel: "#design", text: "the cat sat on my tablet again" },
  { user: "brad.from.platform", channel: "#general", text: "lol" },
  { user: "qa.jess", channel: "DM", text: "you didn't write tests did you" },
  { user: "ceo", channel: "#all-hands", text: "synergy 🤝 alignment 🎯 leverage 📈" },
  { user: "the.intern", channel: "DM", text: "is it normal that everything is on fire" },
];
