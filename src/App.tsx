import { BrowserRouter, Route, Routes } from "react-router";
import { NavBar } from "./components/NavBar.tsx";
import AboutPage from "./pages/AboutPage.tsx";
import InputPage from "./pages/InputPage.tsx";
import SettingsPage from "./pages/SettingsPage.tsx";

const App = () => (
  <BrowserRouter>
    <div className="app">
      <NavBar />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<InputPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/about" element={<AboutPage />} />
        </Routes>
      </main>
    </div>
  </BrowserRouter>
);

export default App;
