import React, { useEffect, useState } from "react";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  Link,
  useNavigate,
  Navigate,
} from "react-router-dom";
import axios from "axios";
import { BasketProvider } from "./BasketContext";
import Menu from "./components/menu/Menu";
import Basket from "./Basket";
import Login from "./components/authentication/authentication";
import WaiterDashboard from "./components/dashboard/WaiterDashboard";
import KitchenDashboard from "./components/dashboard/KitchenStaffDashboard";
import CustomerDashboard from "./components/dashboard/CustomerDashboard";
import ManagerDashboard from "./components/dashboard/ManagerDashboard";

function App() {
  // Initially, no user is logged in.
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState(""); // "WAITER", "KITCHEN_STAFF", "CUSTOMER", or "MANAGER"

  // On mount, check localStorage for an existing role.
  useEffect(() => {
    const storedRole = localStorage.getItem("role");
    if (storedRole) {
      setUserRole(storedRole);
      setIsLoggedIn(true);
    }
  }, []);

  // Listen for changes to the "role" key in localStorage.
  useEffect(() => {
    const handleStorageChange = (event) => {
      if (event.key === "role") {
        setUserRole(event.newValue || "");
        setIsLoggedIn(!!event.newValue);
      }
    };
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  // When a login occurs, update state and localStorage.
  const handleLogin = (role) => {
    localStorage.setItem("role", role);
    setUserRole(role);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    localStorage.removeItem("role");
    setUserRole("");
    setIsLoggedIn(false);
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
          {isLoggedIn && userRole === "CUSTOMER" && <Route path="/dashboard" element={<CustomerDashboard />} />}
          {isLoggedIn && userRole === "MANAGER" && <Route path="/dashboard" element={<ManagerDashboard />} />}

          {/* If not logged in, redirect /dashboard to /login */}
          {!isLoggedIn && <Route path="/dashboard" element={<Navigate to="/login" replace />} />}

          {/* Fallback route */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
    </BasketProvider>
  );
}

function Navbar({ isLoggedIn, handleLogout, userRole }) {
  const navigate = useNavigate();
  return (
    <nav
      style={{
        padding: "10px",
        textAlign: "center",
        borderBottom: "1px solid #ccc",
        backgroundColor: "#333",
      }}
    >
      <StyledLink to="/">Menu</StyledLink>
      <StyledLink to="/basket">Basket</StyledLink>
      {isLoggedIn ? (
        <>
          <StyledLink to="/dashboard">Dashboard</StyledLink>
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
      ) : (
        <>
          <StyledLink to="/login">Login</StyledLink>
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

  // Customer login: creates a new customer user.
  const handleCustomerLogin = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: `Guest_${Math.floor(Math.random() * 1000000)}`,
        }),
      });
      if (!response.ok) {
        throw new Error("Failed to create customer");
      }
      const responseData = await response.json();
      console.log("Customer created successfully:", responseData);
      localStorage.setItem("userId", responseData.id);
      localStorage.setItem("role", "CUSTOMER");
      localStorage.setItem("flag", "ACTIVE");
      handleLogin("CUSTOMER");
      navigate("/dashboard");
    } catch (error) {
      console.error("Error creating customer:", error);
      alert("Failed to register as a customer.");
    }
  };

  // Staff login
  const handleStaffLogin = async (credentials) => {
    try {
      const response = await axios.post("http://localhost:8080/api/auth/login", {
        username: credentials.username,
        password: credentials.password,
      });
      if (response.data.success) {
        const { role, id } = response.data;
        localStorage.setItem("userId", id);
        localStorage.setItem("role", role);
        handleLogin(role);
        navigate("/dashboard");
      } else {
        alert("Invalid login credentials.");
      }
    } catch (error) {
      console.error("Staff login failed:", error);
      alert("Login failed. Please try again.");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      {/* Render the Login component for staff login */}
      <Login handleLogin={handleStaffLogin} />
      <div style={{ marginTop: "20px" }}>
        <button onClick={handleCustomerLogin} style={{ marginRight: "20px" }}>
          I am a new customer
        </button>
      </div>
    </div>
  );
}

const NotFound = () => (
  <div style={{ textAlign: "center", marginTop: "50px" }}>
    <h1>404 - Page Not Found</h1>
  </div>
);

export default App;
