export type DailyTheme = {
  id: string;
  name: string;
  day: number; // 0 for Sunday, 1 for Monday, etc.
  planet: string;
  description: string;
};

export const dailyThemes: DailyTheme[] = [
  {
    id: "theme-surya",
    name: "Surya",
    day: 0,
    planet: "Sun",
    description: "A theme of vitality and radiance.",
  },
  {
    id: "theme-chandra",
    name: "Chandra",
    day: 1,
    planet: "Moon",
    description: "A calming, introspective theme.",
  },
  {
    id: "theme-mangala",
    name: "Mangala",
    day: 2,
    planet: "Mars",
    description: "A theme of energy and action.",
  },
  {
    id: "theme-budha",
    name: "Budha",
    day: 3,
    planet: "Mercury",
    description: "A theme of intellect and nature.",
  },
  {
    id: "theme-brihaspati",
    name: "Brihaspati",
    day: 4,
    planet: "Jupiter",
    description: "A theme of wisdom and expansion.",
  },
  {
    id: "theme-shukra",
    name: "Shukra",
    day: 5,
    planet: "Venus",
    description: "A theme of beauty and creativity.",
  },
  {
    id: "theme-shani",
    name: "Shani",
    day: 6,
    planet: "Saturn",
    description: "A theme of discipline and contemplation.",
  },
];
