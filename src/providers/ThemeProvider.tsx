"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { dailyThemes, type DailyTheme } from "@/lib/daily-themes";

type ThemeProviderProps = {
  children: ReactNode;
};

type ThemeProviderState = {
  theme: string;
  setTheme: (theme: string) => void;
};

const initialState: ThemeProviderState = {
  theme: "theme-surya", // Default theme
  setTheme: () => null,
};

const ThemeProviderContext = createContext<ThemeProviderState>(initialState);

export function ThemeProvider({ children }: ThemeProviderProps) {
  const [theme, setTheme] = useState<string>(() => {
    // Get theme based on the day of the week
    const dayIndex = new Date().getDay();
    return dailyThemes.find(t => t.day === dayIndex)?.id || "theme-surya";
  });

  useEffect(() => {
    const root = window.document.documentElement;

    // Remove old theme classes
    dailyThemes.forEach(t => root.classList.remove(t.id));

    // Add new theme class
    root.classList.add(theme);
  }, [theme]);

  const value = {
    theme,
    setTheme: (newTheme: string) => {
      setTheme(newTheme);
    },
  };

  return (
    <ThemeProviderContext.Provider value={value}>
      {children}
    </ThemeProviderContext.Provider>
  );
}

export const useTheme = () => {
  const context = useContext(ThemeProviderContext);

  if (context === undefined)
    throw new Error("useTheme must be used within a ThemeProvider");

  return context;
};
