import React, { useEffect, useState } from "react";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  Link,
  useNavigate,
  Navigate,
} from "react-router-dom";
import { BasketProvider } from "./components/basket/BasketContext";
import Menu from "./components/menu/Menu";
import Basket from "./components/basket/Basket";
import Login from "./components/authentication/authentication";
import WaiterDashboard from "./components/dashboard/WaiterDashboard";
import KitchenDashboard from "./components/dashboard/KitchenStaffDashboard";
import CustomerDashboard from "./components/dashboard/CustomerDashboard";
import ManagerDashboard from "./components/dashboard/ManagerDashboard";
import Register from "./components/authentication/Register";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState(""); // "WAITER", "KITCHEN_STAFF", "CUSTOMER", or "MANAGER"

  useEffect(() => {
    const storedRole = localStorage.getItem("role");
    if (storedRole) {
      setUserRole(storedRole);
      setIsLoggedIn(true);
    } else {
      setUserRole("CUSTOMER");
      setIsLoggedIn(true);
      localStorage.setItem("role", "CUSTOMER");
    }
  }, []);

  const handleLogin = (role) => {
    setIsLoggedIn(true);
    setUserRole(role);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserRole("CUSTOMER");
    localStorage.setItem("role", "CUSTOMER");
    localStorage.removeItem("workerId");
    sessionStorage.clear();
    window.location.reload();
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
          {!isLoggedIn && (
            <Route
              path="/dashboard"
              element={<Navigate to="/login" replace />}
            />
          )}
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
      className="navbar navbar-expand-lg navbar-dark bg-dark"
      style={{ padding: "10px" }}
    >
      <div className="container-fluid">
        <Link className="navbar-brand text-white" to="/">
          Menu
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link text-white" to="/basket">
                Basket
              </Link>
            </li>
            {userRole === "CUSTOMER" ? (
              localStorage.getItem("userId") ? (
                <>
                  <li className="nav-item">
                    <Link className="nav-link text-white" to="/dashboard">
                      Dashboard
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link text-white" to="/login">
                      Login
                    </Link>
                  </li>
                </>
              ) : (
                <li className="nav-item">
                  <Link className="nav-link text-white" to="/dashboard">
                    Dashboard
                  </Link>
                </li>
              )
            ) : (
              <>
                {(userRole === "WAITER" ||
                  userRole === "KITCHEN_STAFF" ||
                  userRole === "MANAGER") && (
                  <li className="nav-item">
                    <Link className="nav-link text-white" to="/dashboard">
                      Dashboard
                    </Link>
                  </li>
                )}
                <li className="nav-item">
                  <button
                    onClick={() => {
                      handleLogout();
                      navigate("/");
                    }}
                    className="btn btn-danger ms-2"
                  >
                    Logout
                  </button>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}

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
      if (!response.ok) throw new Error("Failed to create customer");
      const responseData = await response.json();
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
    <div className="text-center mt-5">
      <Login handleLogin={handleLogin} />
    </div>
  );
}

const NotFound = () => (
  <div className="text-center mt-5">
    <h1>404 - Page Not Found</h1>
  </div>
);

export default App;
