import React, { useEffect, useState } from "react"; 
import { BrowserRouter as Router, Route, Routes, Link, useNavigate, Navigate } from "react-router-dom";
import { BasketProvider } from "./BasketContext";
import Menu from "./components/menu/Menu";
import Basket from "./Basket";
import Login from "./components/authentication/authentication";
import WaiterDashboard from "./components/dashboard/WaiterDashboard";
import KitchenDashboard from "./components/dashboard/KitchenStaffDashboard";
import CustomerDashboard from "./components/dashboard/CustomerDashboard";
import OwnerDashboard from "./components/dashboard/OwnerDashboard";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState(''); // "WAITER", "KITCHEN_STAFF", "CUSTOMER", or "OWNER"

  useEffect(() => {
    const storedRole = localStorage.getItem("role");
    if(storedRole) {
      setUserRole(storedRole);
      setIsLoggedIn(true);
    }
  }, []);
  
  const handleLogin = (role) => {
    setIsLoggedIn(true);
    setUserRole(role);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserRole("");
    localStorage.removeItem("role");
    window.location.reload();
  };

  return (
    <BasketProvider>
      <Router>
        <Navbar isLoggedIn={isLoggedIn} handleLogout={handleLogout} userRole={userRole} />
        <Routes>
          <Route path="/" element={<Menu />} />
          <Route path="/basket" element={<Basket />} />
          <Route path="/login" element={<LoginWithBypass handleLogin={handleLogin} />} />
          
          {/* Conditional dashboard routes */}
          {isLoggedIn && userRole === "WAITER" && <Route path="/dashboard" element={<WaiterDashboard />} />}
          {isLoggedIn && userRole === "KITCHEN_STAFF" && <Route path="/dashboard" element={<KitchenDashboard />} />}
          {isLoggedIn && userRole === "CUSTOMER" && (
            <Route path="/customer-dashboard" element={<CustomerDashboard />} />
          )}
          {isLoggedIn && userRole === "OWNER" && <Route path="/owner-dashboard" element={<OwnerDashboard />} />}
          
          {/* If not logged in, redirect /dashboard to /login */}
          {!isLoggedIn && <Route path="/dashboard" element={<Navigate to="/login" replace />} />}
          
          {/* Fallback route for unmatched paths */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
    </BasketProvider>
  );
}

function Navbar({ isLoggedIn, handleLogout, userRole }) {
  const navigate = useNavigate();

  return (
    <nav style={{ padding: "10px", textAlign: "center", borderBottom: "1px solid #ccc", backgroundColor: "#333" }}>
      <StyledLink to="/">Menu</StyledLink>
      <StyledLink to="/basket">Basket</StyledLink>

      {isLoggedIn && userRole === "CUSTOMER" && (
        <StyledLink to="/customer-dashboard">Customer Dashboard</StyledLink>
      )}

      {isLoggedIn && userRole === "OWNER" && (
        <StyledLink to="/owner-dashboard">Owner Dashboard</StyledLink>
      )}

      {!isLoggedIn ? (
        <StyledLink to="/login">Login</StyledLink>
      ) : (
        <>
          {(userRole === "WAITER" || userRole === "KITCHEN_STAFF") && (
            <StyledLink to="/dashboard">Dashboard</StyledLink>
          )}
          <button 
            onClick={() => { 
              handleLogout();
              navigate("/");
            }}
            style={{
              margin: "10px", 
              padding: "8px 16px", 
              backgroundColor: "#e74c3c", 
              color: "white",
              border: "none",
              cursor: "pointer",
              borderRadius: "5px",
              transition: "background-color 0.3s ease",
            }}
            onMouseEnter={(e) => (e.target.style.backgroundColor = "#c0392b")}
            onMouseLeave={(e) => (e.target.style.backgroundColor = "#e74c3c")}
          >
            Logout
          </button>
        </>
      )}
    </nav>
  );
}

const StyledLink = ({ to, children }) => {
  return (
    <Link 
      to={to} 
      style={{
        margin: "10px",
        padding: "8px 16px",
        textDecoration: "none",
        backgroundColor: "#4CAF50",
        color: "white",
        borderRadius: "5px",
        fontSize: "16px",
        transition: "background-color 0.3s ease",
      }}
      onMouseEnter={(e) => (e.target.style.backgroundColor = "#45a049")}
      onMouseLeave={(e) => (e.target.style.backgroundColor = "#4CAF50")}
    >
      {children}
    </Link>
  );
};

function LoginWithBypass({ handleLogin }) {
  const navigate = useNavigate();

  const handleLoginSuccess = (role) => {
    handleLogin(role);
    navigate("/");
  };

  const handleBypassLogin = () => {
    // For testing, default role can be set here (e.g., "CUSTOMER")
    handleLogin("CUSTOMER");
    navigate("/");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <Login handleLogin={handleLoginSuccess} />
      <button
        onClick={handleBypassLogin}
        style={{
          marginTop: "10px",
          padding: "10px 20px",
          backgroundColor: "#3498db",
          color: "white",
          border: "none",
          cursor: "pointer",
          borderRadius: "5px",
          transition: "background-color 0.3s ease",
        }}
        onMouseEnter={(e) => (e.target.style.backgroundColor = "#2980b9")}
        onMouseLeave={(e) => (e.target.style.backgroundColor = "#3498db")}
      >
        Bypass Login
      </button>
    </div>
  );
}

// Fallback component for unmatched routes
const NotFound = () => (
  <div style={{ textAlign: "center", marginTop: "50px" }}>
    <h1>404 - Page Not Found</h1>
  </div>
);

export default App;