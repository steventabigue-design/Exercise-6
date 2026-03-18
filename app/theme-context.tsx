import React, { createContext, useContext, useState, useMemo } from "react";

type ThemeType = "dark" | "light";

type ThemeColors = {
  background: string;
  surface: string;   // Previously 'card'
  text: string;
  textSecondary: string; // Previously 'subtext'
  input: string;
  border: string;
  primary: string;   // The main action color (Inverted)
  onPrimary: string; // Text on top of primary
};

type ThemeContextType = {
  theme: ThemeType;
  colors: ThemeColors;
  toggleTheme: () => void;
};

/**
 * Obsidian Dark: High contrast, deep blacks.
 */
const darkColors: ThemeColors = {
  background: "#000000",
  surface: "#0A0A0A",
  text: "#FFFFFF",
  textSecondary: "#444444",
  input: "#000000",
  border: "#1A1A1A",
  primary: "#FFFFFF",
  onPrimary: "#000000",
};

/**
 * Obsidian Light: Clean, clinical, gallery white.
 */
const lightColors: ThemeColors = {
  background: "#FFFFFF",
  surface: "#F5F5F5",
  text: "#000000",
  textSecondary: "#888888",
  input: "#FFFFFF",
  border: "#E5E5E5",
  primary: "#000000",
  onPrimary: "#FFFFFF",
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<ThemeType>("dark");

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  // Memoize colors to prevent unnecessary re-renders when consumed
  const colors = useMemo(() => (theme === "dark" ? darkColors : lightColors), [theme]);

  return (
    <ThemeContext.Provider value={{ theme, colors, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useThemeContext() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useThemeContext must be used inside ThemeProvider");
  }
  return context;
}