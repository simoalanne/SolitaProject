import { Routes, Route } from "react-router";
import InputPage from "../pages/InputPage.tsx";
import { SettingsPage } from "../pages/settingsPage.tsx";
import { AboutPage } from "../pages/aboutPage.tsx";


export const AppRoutes = () => {
    return (
        <Routes>
            <Route path="/" element={<InputPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/about" element={<AboutPage />} />
        </Routes>
    );
};