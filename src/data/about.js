// About page content. Replace the sample text with the company's own.
export const story = {
  title: "Our story",
  paragraphs: [
    "Write how and when the company started, and what it set out to do.",
    "Describe the design philosophy: how the team approaches a space, a client and a budget.",
  ],
};
export const values = [
  ["Vision", "Describe the long-term goal of the company."],
  ["Mission", "Describe what the company does for clients every day."],
  ["Values", "List the principles the team will not compromise on."],
];
export const founder = {
  name: "Founder name",
  role: "Founder and Principal Architect",
  message: "Write a short, personal message from the founder here.",
  image: "/images/founder.jpg",
};
export const team = [1, 2, 3, 4].map((n) => ({
  name: "Team member",
  role: "Role",
  image: `/images/team-${n}.jpg`,
}));
export const reasons = [
  ["Design and build under one roof", "One team from concept to handover."],
  ["Clear budgets", "Costs agreed and tracked at every stage."],
  ["Residential and commercial experience", "Homes, offices, retail and hospitality."],
  ["Quality materials", "Trusted vendors and careful site supervision."],
];
