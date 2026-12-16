export type PromotedSite = {
  slug: string;
  name: string;
  url: string;
  description: string;
  buttonText: string;
  category: string;
  headline: string;
  tagline: string;
  theme: "warm" | "terminal";
};

export const promotedSites: PromotedSite[] = [
  {
    slug: "clickimagine",
    name: "ClickImagine",
    url: "https://clickimagine.com",
    description:
      "A collection of practical online tools for managing your home, family routines, notes, bills, and vehicles.",
    buttonText: "Explore the tools",
    category: "Digital tools",
    headline: "Make room for what matters.",
    tagline: "Small tools. A little more ease.",
    theme: "warm",
  },
  {
    slug: "webtechpie",
    name: "Webtechpie",
    url: "https://www.webtechpie.com",
    description:
      "A web development community and solutions hub for learning, sharing code, and building projects together.",
    buttonText: "Explore Webtechpie",
    category: "Community + studio",
    headline: "Build things that compile, together.",
    tagline: "Low bug count · High curiosity",
    theme: "terminal",
  },
];
