export type PromotedSite = {
  slug: string;
  name: string;
  url: string;
  description: string;
  buttonText: string;
  category: string;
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
  },
];
