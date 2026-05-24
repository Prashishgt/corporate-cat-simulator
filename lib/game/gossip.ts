import { pick } from "../utils";
import { SLACK_USERS } from "./slackMessages";

const OBSERVATIONS = [
  "the orange cat hasn't worked in 4 days",
  "you've been on PTO without putting it in Workday",
  "you log into Slack at 11am exactly",
  "you have not opened Jira this quarter",
  "you closed 14 PRs by sitting on the keyboard",
  "you've been hoarding the good pens",
  "you renamed every meeting room to 'nap'",
  "you cried in the 4th-floor bathroom on Tuesday",
  "you stole the snack budget",
  "you forwarded the all-hands invite to 'spam'",
];

const SIGHTINGS = [
  "sleeping under the desk",
  "ordering DoorDash to the office",
  "in the parking lot at 2pm",
  "talking to the plant",
  "wearing the same hoodie since Tuesday",
  "drafting a resignation email",
  "asleep in the wellness room",
  "feral in the kitchen",
];

const PLACES = [
  "the kitchen",
  "the wellness pod",
  "the bathroom",
  "the parking lot",
  "the snack closet",
  "the CEO's office",
  "the standing desk we don't use",
];

const RUMORS = [
  "management fears your zoomies",
  "leadership is 'realigning' your team",
  "your PIP is being drafted in Google Docs",
  "you're being considered for a promotion (suspicious)",
  "the company is running out of money",
  "the cat is the most productive person here",
  "we're pivoting to AI again",
  "the layoffs spreadsheet was leaked",
];

export interface GossipItem {
  id: string;
  ts: number;
  text: string;
  suspicion: number;
  loyalty: number;
  stress: number;
}

export function generateGossip(): GossipItem {
  const r = Math.random();
  let text: string;
  if (r < 0.35) {
    const u = pick(SLACK_USERS);
    text = `${u.user}: "${pick(OBSERVATIONS)}"`;
  } else if (r < 0.7) {
    const u = pick(SLACK_USERS);
    text = `${u.user} saw you ${pick(SIGHTINGS)} near ${pick(PLACES)}.`;
  } else {
    text = `rumor: ${pick(RUMORS)}.`;
  }
  return {
    id: crypto.randomUUID(),
    ts: Date.now(),
    text,
    suspicion: 4 + Math.floor(Math.random() * 6),
    loyalty: -(1 + Math.floor(Math.random() * 3)),
    stress: 1 + Math.floor(Math.random() * 3),
  };
}
