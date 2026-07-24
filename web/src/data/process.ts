export type ProcessStep = {
  index: string;
  title: string;
  description: string;
};

export const processSteps: ProcessStep[] = [
  {
    index: "01",
    title: "Discovery",
    description:
      "A call to understand your business, your audience, and what's actually broken or missing today — not a form, a conversation.",
  },
  {
    index: "02",
    title: "Research",
    description:
      "We look at your competitors, your market, and how people currently experience your brand, so decisions are informed rather than guessed.",
  },
  {
    index: "03",
    title: "Strategy",
    description:
      "We define what success looks like for this specific project — the positioning, the priorities, and what we're deliberately not doing.",
  },
  {
    index: "04",
    title: "Planning",
    description:
      "Scope, milestones, and timeline, written down and agreed before any design or code starts — no surprises mid-project.",
  },
  {
    index: "05",
    title: "Design",
    description:
      "The visual system and experience — every screen, state, and interaction — designed and reviewed with you before development begins.",
  },
  {
    index: "06",
    title: "Development",
    description:
      "Engineers build the approved design into fast, production-grade software, with regular check-ins so nothing arrives as a surprise.",
  },
  {
    index: "07",
    title: "Testing",
    description:
      "Cross-browser, cross-device, and edge-case testing before anything goes live — including a walkthrough with you.",
  },
  {
    index: "08",
    title: "Launch",
    description:
      "We ship, monitor closely for the first days, and fix anything that surfaces under real traffic before calling it done.",
  },
  {
    index: "09",
    title: "Support & Growth",
    description:
      "Launch is the start, not the finish — we stay reachable for fixes, iteration, and the next phase of the project.",
  },
];
