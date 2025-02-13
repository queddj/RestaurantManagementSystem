import React, { useState } from "react";
import { BrowserRouter as Router, Route, Routes, useNavigate } from "react-router-dom";
import { BasketProvider } from "./BasketContext";
import Menu from "./Menu"; // Menu component for all users to see
import Login from "./authentication"; // Login component for waiters and kitchen staff

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState(""); // "waiter" or "kitchen staff"

  return (
    <BasketProvider>
    <Router>
      <Routes>
        {!isLoggedIn ? (
          <Route path="*" element={<LoginWithBypass handleLogin={(role) => { setIsLoggedIn(true); setUserRole(role); }} />} />
        ) : (
          <Route path="*" element={<Menu />} />
        )}
      </Routes>
    </Router>
    </BasketProvider>
  );
}

// Component for login with a bypass button
function LoginWithBypass({ handleLogin }) {
  const navigate = useNavigate();

  const handleBypassLogin = () => {
    handleLogin("waiter"); // Set default role for testing
    navigate("/"); // Navigate to Menu
  };

  return (
    <div>
      <Login handleLogin={handleLogin} />
      <button onClick={handleBypassLogin} style={{ marginTop: "10px" }}>
        Bypass Login
      </button>
    </div>
  );
}

export default App;
