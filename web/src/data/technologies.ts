export type TechGroup = {
  title: string;
  items: string[];
};

export const technologyGroups: TechGroup[] = [
  { title: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
  { title: "Mobile", items: ["Flutter", "React Native"] },
  { title: "Backend", items: ["Node.js", "Firebase", "Supabase"] },
  { title: "Data", items: ["MongoDB", "PostgreSQL"] },
  { title: "Infrastructure", items: ["Docker", "Cloud Platforms"] },
  { title: "Intelligence", items: ["AI Integrations"] },
];

export const technologyMarquee: string[] = technologyGroups.flatMap(
  (group) => group.items,
);
