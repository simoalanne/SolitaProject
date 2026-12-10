import { useContext } from "react";
import { useTranslation } from "../i18n/useTranslation.tsx";
import { SettingsContext, type Language } from "../settings.ts";
import "../styles/settingsPage.css";

const SettingsPage = () => {
  const { theme, setTheme, language, setLanguage } = useContext(SettingsContext);
  const { t } = useTranslation();

  return (
    <div className="settings-page">
      <h1>{t("settings")}</h1>
      <p>{t("settings_description")}</p>

      <section className="settings-section">
        <label className="toggle-label">
          <input
            type="checkbox"
            className="toggle-checkbox"
            checked={theme === "dark"}
            onChange={(e) => setTheme(e.target.checked ? "dark" : "light")}
            aria-label="Toggle dark mode"
          />
          <span>{t("dark_mode")}</span>
        </label>
      </section>

      <section className="settings-section">
        <label className="select-label">{t("language")}</label>
        <select
          className="language-select"
          value={language}
          onChange={(e) => setLanguage(e.target.value as Language)}
          aria-label="Select language"
        >
          <option value="fi">{t("finnish")}</option>
          <option value="en">{t("english")}</option>
        </select>
      </section>
    </div>
  );
};

export default SettingsPage;
