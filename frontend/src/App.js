import React, { useState } from "react";
import { BrowserRouter as Router, Route, Routes, Link, useNavigate } from "react-router-dom";
import { BasketProvider } from "./BasketContext";
import Menu from "./components/menu/Menu";
import Basket from "./Basket";
import Login from "./components/authentication/authentication";
import WaiterDashboard from "./components/dashboard/WaiterDashboard";
import KitchenDashboard from "./components/dashboard/KitchenStaffDashboard";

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
            <Route
              path="*"
              element={<LoginWithBypass handleLogin={handleLogin} />}
            />
          </Routes>
        ) : (
          <>
            <Navbar userRole={userRole} /> {/* Pass userRole to Navbar */}
            <Routes>
              <Route path="/" element={<Menu />} />
              <Route path="/basket" element={<Basket />} />
			  {userRole === "WAITER" && <Route path="/WAITERDashboard" element={<WaiterDashboard />} />}
			  {userRole === "KITCHEN_STAFF" && <Route path="/KITCHEN_STAFFDashboard" element={<KitchenDashboard />} />}
            </Routes>
          </>
        )}
      </Router>
    </BasketProvider>
  );
}

// Navbar
function Navbar({ userRole }) {
  return (
    <nav style={{
      backgroundColor: "#333",
      padding: "15px 0",
      textAlign: "center",
      boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.2)",
      position: "sticky",
      top: "0",
      zIndex: "1000",
    }}>
      <Link to="/" style={navLinkStyle}>Menu</Link>
      <Link to="/basket" style={navLinkStyle}>Basket</Link>
      {(userRole === "WAITER" || userRole === "KITCHEN_STAFF") && (
        <Link to={`/${userRole}Dashboard`} style={navLinkStyle}>Dashboard</Link>
      )}
    </nav>
  );
}

const navLinkStyle = {
  color: "white",
  textDecoration: "none",
  margin: "15px",
  padding: "10px 20px",
  backgroundColor: "#ff7f50",
  borderRadius: "8px",
  fontSize: "16px",
  fontWeight: "bold",
  transition: "all 0.3s ease",
};


// Bypass login for testing
function LoginWithBypass({ handleLogin }) {
  const navigate = useNavigate();

  const handleBypassLogin = () => {
    handleLogin(""); // Set default role for testing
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
