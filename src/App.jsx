import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";

// Páginas
import LoginPage from "./pages/LoginPage";
import HomePage from "./pages/HomePage";
import Dashboard from "./pages/Dashboard";
import MobileView from "./pages/MobileView";
import CommunityBoard from "./pages/CommunityBoard";

// Layout global
import Navigation from "./components/Navigation";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = () => setIsLoggedIn(true);
  const handleLogout = () => setIsLoggedIn(false);

  return (
    <Router>
      <div className="min-h-screen bg-slate-900 text-white">

        {/* Si NO está logueado → mostrar Login */}
        {!isLoggedIn ? (
          <LoginPage onLogin={handleLogin} />
        ) : (
          <>
            {/* Sidebar */}
            <Navigation onLogout={handleLogout} />

            {/* CONTENIDO PRINCIPAL */}
            {/*  ml-64 = deja espacio para el sidebar */}
            <div className="pt-10 px-6 ml-64 min-h-screen">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/mobile" element={<MobileView />} />
                <Route path="/community" element={<CommunityBoard />} />

                {/* Ruta por defecto */}
                <Route path="*" element={<Navigate to="/" />} />
              </Routes>
            </div>
          </>
        )}
      </div>
    </Router>
  );
}

export default App;
