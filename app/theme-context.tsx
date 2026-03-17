import React, { createContext, useContext, useState } from "react";

type ThemeType = "dark" | "light";

type ThemeColors = {
  background: string;
  card: string;
  text: string;
  subtext: string;
  input: string;
  border: string;
  button: string;
  buttonText: string;
};

type ThemeContextType = {
  theme: ThemeType;
  colors: ThemeColors;
  toggleTheme: () => void;
};

const darkColors: ThemeColors = {
  background: "#020617",
  card: "#111827",
  text: "#ffffff",
  subtext: "#94a3b8",
  input: "#1e293b",
  border: "#334155",
  button: "#22c55e",
  buttonText: "#03120a",
};

const lightColors: ThemeColors = {
  background: "#f8fafc",
  card: "#ffffff",
  text: "#0f172a",
  subtext: "#475569",
  input: "#e2e8f0",
  border: "#cbd5e1",
  button: "#2563eb",
  buttonText: "#ffffff",
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<ThemeType>("dark");

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const colors = theme === "dark" ? darkColors : lightColors;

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