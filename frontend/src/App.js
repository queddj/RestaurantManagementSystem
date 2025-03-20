import React, { useEffect, useState } from "react";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  Link,
  useNavigate,
  Navigate,
} from "react-router-dom";
import { BasketProvider } from "./BasketContext";
import Menu from "./components/menu/Menu";
import Basket from "./Basket";
import Login from "./components/authentication/authentication";
import WaiterDashboard from "./components/dashboard/WaiterDashboard";
import KitchenDashboard from "./components/dashboard/KitchenStaffDashboard";
import CustomerDashboard from "./components/dashboard/CustomerDashboard";
import ManagerDashboard from "./components/dashboard/ManagerDashboard";
import Register from "./components/authentication/Register";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState(""); // "WAITER", "KITCHEN_STAFF", "CUSTOMER", or "Manager"

  useEffect(() => {
    const storedRole = localStorage.getItem("role");
    if (storedRole) {
      setUserRole(storedRole);
      setIsLoggedIn(true);
    } else {
      // Default to CUSTOMER if no role is stored
      setUserRole("CUSTOMER");
      setIsLoggedIn(true);
      localStorage.setItem("role", "CUSTOMER"); // Persist default role
    }
  }, []);

  const handleLogin = (role) => {
    setIsLoggedIn(true);
    setUserRole(role);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserRole("CUSTOMER"); // Default to CUSTOMER view on logout
    localStorage.setItem("role", "CUSTOMER");
    sessionStorage.clear();
    window.location.reload();
    // Refresh webpage when user logs out
    // prevents customers from being able to see edit and mark unavailable buttons
    // when a staff member logs out
  };

  return (
    <BasketProvider>
      <Router>
        <Navbar
          isLoggedIn={isLoggedIn}
          handleLogout={handleLogout}
          userRole={userRole}
        />
        <Routes>
          <Route path="/" element={<Menu />} />
          <Route path="/basket" element={<Basket />} />
          <Route
            path="/login"
            element={<LoginWithBypass handleLogin={handleLogin} />}
          />
          <Route path="/register" element={<Register />} />

          {/* Conditional dashboard routes */}
          {isLoggedIn && userRole === "WAITER" && (
            <Route path="/dashboard" element={<WaiterDashboard />} />
          )}
          {isLoggedIn && userRole === "KITCHEN_STAFF" && (
            <Route path="/dashboard" element={<KitchenDashboard />} />
          )}
          {userRole === "CUSTOMER" && (
            <Route path="/dashboard" element={<CustomerDashboard />} />
          )}
          {isLoggedIn && userRole === "MANAGER" && (
            <Route path="/dashboard" element={<ManagerDashboard />} />
          )}

          {/* If not logged in, redirect /dashboard to /login */}
          {!isLoggedIn && (
            <Route
              path="/dashboard"
              element={<Navigate to="/login" replace />}
            />
          )}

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

      {/* If user is logged in as CUSTOMER (default), show Login link and also customer dashboard*/}
      {userRole === "CUSTOMER" ? (
        <>
          {localStorage.getItem("userId") != null ? (
            <>
              <StyledLink to="/dashboard">Dashboard</StyledLink>
              <StyledLink to="/login">Login</StyledLink>
            </>
          ) : (
            <StyledLink to="/dashboard">Dashboard</StyledLink>
          )}
        </>
      ) : (
        <>
          {/* For staff roles, show Dashboard and Logout */}
          {(userRole === "WAITER" ||
            userRole === "KITCHEN_STAFF" ||
            userRole === "MANAGER") && (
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
      console.log("User created successfully:", responseData);

      // Store user details in local storage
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
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <Login handleLogin={handleLogin} />
      <button onClick={handleCustomerLogin}>I am a new customer</button>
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
