export type ThemeId =
  | 'home'
  | 'research'
  | 'knowledge'
  | 'shastra'
  | 'psychology'
  | 'ayurveda'
  | 'science';

export type Theme = {
  primaryColor: string;
  gradient: [string, string];
};

export const themes: Record<ThemeId, Theme> = {
  home: {
    primaryColor: 'hsl(45, 91%, 59%)', // yellow-500
    gradient: ['#fde047', '#f59e0b'],
  },
  research: {
    primaryColor: 'hsl(210, 40%, 50%)', // blue-500
    gradient: ['#60a5fa', '#3b82f6'],
  },
  knowledge: {
    primaryColor: 'hsl(262, 52%, 58%)', // violet-500
    gradient: ['#a78bfa', '#8b5cf6'],
  },
  shastra: {
    primaryColor: 'hsl(25, 95%, 53%)', // orange-500
    gradient: ['#fb923c', '#f97316'],
  },
  psychology: {
    primaryColor: 'hsl(322, 72%, 55%)', // pink-500
    gradient: ['#f472b6', '#ec4899'],
  },
  ayurveda: {
    primaryColor: 'hsl(142, 71%, 45%)', // green-500
    gradient: ['#4ade80', '#22c55e'],
  },
  science: {
    primaryColor: 'hsl(198, 93%, 60%)', // cyan-500
    gradient: ['#22d3ee', '#06b6d4'],
  },
};
