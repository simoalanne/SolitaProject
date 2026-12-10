import { useState } from "react";
import { NavLink } from "react-router";
import { useTranslation } from "../i18n/useTranslation.tsx";
import "../styles/nav.css";

export const NavBar = () => {
  const [open, setOpen] = useState(false);
  const { t } = useTranslation();

  return (
    <header>
      <button className="nav-toggle" onClick={() => setOpen((prev) => !prev)}>
        {t("menu")}
      </button>
      <nav className={`nav-links ${open ? "open" : ""}`}>
        <NavLink to="/" end className="nav-link">
          {t("home")}
        </NavLink>
        <NavLink to="/settings" className="nav-link">
          {t("settings")}
        </NavLink>
        <NavLink to="/about" className="nav-link">
          {t("about")}
        </NavLink>
      </nav>
    </header>
  );
};
