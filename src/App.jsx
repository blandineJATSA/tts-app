import { Routes, Route } from "react-router-dom";

import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";

import ProtectedLayout from "./components/layout/ProtectedLayout";

import GeneratorPage from "./pages/app/GeneratorPage";
import VoicesPage from "./pages/app/VoicesPage";
import HistoryPage from "./pages/app/HistoryPage";
import SettingsPage from "./pages/app/SettingsPage";

function App() {
  return (
    <Routes>
      {/* Pages publiques */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* Pages privées / app */}
      <Route path="/app" element={<ProtectedLayout />}>
        <Route index element={<GeneratorPage />} />
        <Route path="voices" element={<VoicesPage />} />
        <Route path="history" element={<HistoryPage />} />
        <Route path="settings" element={<SettingsPage />} />
      </Route>
    </Routes>
  );
}

export default App;
