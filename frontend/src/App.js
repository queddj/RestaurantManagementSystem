import React, { useState } from "react";
import { BrowserRouter as Router, Route, Routes, Link, useNavigate } from "react-router-dom";
import { BasketProvider } from "./BasketContext";
import Menu from "./Menu"; // Menu component for all users to see
import Basket from "./Basket"; // Basket component to view and manage items
import Login from "./authentication"; // Login component for waiters and kitchen staff
import WaiterLogin from "./WaiterLogin"; // Waiter login
import WaiterDashboard from "./WaiterDashboard"; // Waiter's dashboard


function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState(""); // "waiter" or "kitchen staff"

  const handleLogin = (role) => {
    setIsLoggedIn(true);
    setUserRole(role);
  };

  return (
    <BasketProvider>
      <Router>
        {!isLoggedIn ? (
          <Routes>
            <Route path="*"element={<LoginWithBypass handleLogin={handleLogin} />} />
            <Route  path="/waiter-login" element={<WaiterLogin handleLogin={handleLogin} />} /> {/* New Waiter Login Route */}
            
          </Routes>
        ) : (
          <>
            <Navbar />
            <Routes>
              <Route path="/" element={<Menu />} />
              <Route path="/basket" element={<Basket />} />
              {userRole === "waiter" && <Route path="/waiter-dashboard" element={<WaiterDashboard />} />}
            </Routes>
          </>
        )}
      </Router>
    </BasketProvider>
  );
}

// Navbar
function Navbar() {
  return (
    <nav style={{ padding: "10px", textAlign: "center", borderBottom: "1px solid #ccc" }}>
      <Link to="/" style={{ margin: "10px" }}>Menu</Link>
      <Link to="/basket" style={{ margin: "10px" }}>Basket</Link>
      <Link to="/waiter-login" style={{ margin: "10px" }}>Waiter Login</Link> {/* New Link to Waiter Login */}
    </nav>
  );
}

// Bypass login for testing
function LoginWithBypass({ handleLogin }) {
  const navigate = useNavigate();

  const handleBypassLogin = () => {
    handleLogin("waiter"); // Set default role for testing
    navigate("/"); // Navigate to Menu after login
    
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <Login handleLogin={handleLogin} />
      <button
        onClick={handleBypassLogin}
        style={{
          marginTop: "10px",
          padding: "8px 16px",
          backgroundColor: "black",
          color: "white",
          border: "none",
          cursor: "pointer",
          borderRadius: "5px",
        }}
      >
        Bypass Login
      </button>
    </div>
  );
}

export default App;
