import { useEffect, useState, type ReactNode } from "react";
import { SettingsContext, type Language, type Theme } from "./settings.ts";

const useStoredState = <T extends string>(key: string, fallback: T) => {
  const [value, setValue] = useState<T>(
    () => (localStorage.getItem(key) as T | null) ?? fallback
  );
  useEffect(() => localStorage.setItem(key, value), [key, value]);
  return [value, setValue] as const;
};

export const SettingsProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useStoredState<Theme>("theme", "light");
  const [language, setLanguage] = useStoredState<Language>("language", "en");

  // Theme colors are CSS variables that depend on the document's data-theme attribute
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return (
    <SettingsContext value={{ theme, setTheme, language, setLanguage }}>
      {children}
    </SettingsContext>
  );
};
