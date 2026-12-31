export interface PhilosophyItem {
  index: string;
  title: string;
  text: string;
}

export interface InterestItem {
  index: string;
  title: string;
  jp: string;
  note: string;
}

export const philosophy: PhilosophyItem[] = [
  {
    index: "01",
    title: "Curiosity before convention.",
    text: "The first question is never how it is usually done. It is what happens if it is done differently — and whether the difference is worth keeping.",
  },
  {
    index: "02",
    title: "Build instead of waiting.",
    text: "An idea is a rumour until something exists. A rough thing in the world teaches more than a perfect plan on paper.",
  },
  {
    index: "03",
    title: "Learn through execution.",
    text: "Every project is a reason to learn a tool, a market or a constraint. The lesson only counts once it has been used.",
  },
  {
    index: "04",
    title: "Design and code are one argument.",
    text: "Type, motion, copy and architecture are not handoffs between disciplines. They are a single point of view, held all the way through.",
  },
  {
    index: "05",
    title: "Stay small, stay honest.",
    text: "One maker can keep every decision close to the work, and every claim close to the truth. Prototypes stay prototypes. Live stays live.",
  },
];

export const interests: InterestItem[] = [
  {
    index: "01",
    title: "Digital products",
    jp: "製品",
    note: "Software with a single job, built, sold and supported like a real business.",
  },
  {
    index: "02",
    title: "Software & technology",
    jp: "技術",
    note: "Web platforms, desktop tools and the quiet engineering that holds them up.",
  },
  {
    index: "03",
    title: "Visual design",
    jp: "視覚",
    note: "Editorial typography, motion and interfaces built to be felt, not just seen.",
  },
  {
    index: "04",
    title: "AI experimentation",
    jp: "実験",
    note: "Local models, generative tools and practical tests of what they are actually good for.",
  },
  {
    index: "05",
    title: "Systems & infrastructure",
    jp: "基盤",
    note: "Deployment, payments, storage and the unglamorous parts that make things reliable.",
  },
  {
    index: "06",
    title: "Independent entrepreneurship",
    jp: "独立",
    note: "Small bets, honest pricing and products that earn their keep without a team.",
  },
];

export const heroVideoCredit = {
  title: "The Vessel sky view",
  source: "Coverr",
  url: "https://coverr.co/videos/the-vessel-sky-view-aeoa1lvin5",
};

export const previewNote =
  "Project previews are live captures of each project's website.";
