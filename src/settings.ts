import { createContext } from "react";

export type Theme = "light" | "dark";
export type Language = "fi" | "en";

export const SettingsContext = createContext<{
  theme: Theme;
  setTheme: (theme: Theme) => void;
  language: Language;
  setLanguage: (language: Language) => void;
}>({
  theme: "light",
  setTheme: () => {},
  language: "en",
  setLanguage: () => {},
});
