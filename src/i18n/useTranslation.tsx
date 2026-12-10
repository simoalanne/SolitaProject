import { useCallback, useContext } from "react";
import { SettingsContext } from "../settings.ts";
import { translations, type TranslationKey } from "./translations.ts";

export const useTranslation = () => {
  const { language } = useContext(SettingsContext);

  /** Translates the key and replaces its {placeholders} with the given vars. */
  const t = useCallback(
    (key: TranslationKey, vars: Record<string, string | number> = {}) => {
      const template: string = translations[language][key] ?? key;
      return template.replace(/\{([^}]+)\}/g, (match, name: string) =>
        name in vars ? String(vars[name]) : match,
      );
    },
    [language],
  );

  return { t, language };
};
