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

/**
 * Main application component that manages user authentication and role-based behavior.
 * The component handles user login, logout, and role management, storing the user's role in
 * localStorage and updating the state accordingly.
 *
 * @function
 */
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

  /**
   * Handles the login process by setting the user as logged in and updating the user role.
   * The role is also saved in localStorage for persistence across sessions.
   *
   * @param {string} role - The role of the user (e.g., "WAITER", "KITCHEN_STAFF", "CUSTOMER", "MANAGER").
   */
  const handleLogin = (role) => {
    setIsLoggedIn(true);
    setUserRole(role);
  };

  /**
   * Handles the logout process by clearing the session data, resetting the user role to "CUSTOMER",
   * and refreshing the page to reflect the changes.
   * This also clears the `workerId` from localStorage and clears the sessionStorage.
   */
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

/**
 * Navbar component that displays the navigation menu with options based on the user's login status and role.
 * It allows users to navigate to different pages such as the Menu, Basket, Dashboard, and Login.
 * If the user is logged in, the navbar will show a Logout button and a Dashboard link based on the user's role.
 *
 * @param {Object} props - The component props. Container for different methods being used in this function.
 * @param {boolean} props.isLoggedIn - The login status of the user.
 * @param {function} props.handleLogout - A function to handle the logout process.
 * @param {string} props.userRole - The role of the user (e.g., "CUSTOMER", "WAITER", "KITCHEN_STAFF", "MANAGER").
 * @returns {JSX.Element} The rendered Navbar component.
 */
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

/**
 * Component that allows the user to log in as a guest customer.
 * This bypasses the normal login flow by creating a temporary customer record
 * and setting the appropriate role in localStorage.
 *
 * @param {Object} props - The component props.
 * @param {function} props.handleLogin - A function to handle the login process by setting the user role.
 * @returns {JSX.Element} The rendered LoginWithBypass component.
 */
function LoginWithBypass({ handleLogin }) {
  const navigate = useNavigate();

  /**
   * Handles the login process for a guest customer by creating a new customer record
   * and setting the user ID and role in localStorage.
   */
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

/**
 * Component that displays a 404 error message when the requested page is not found.
 *
 * @returns {JSX.Element} The rendered NotFound component.
 */
const NotFound = () => (
  <div className="text-center mt-5">
    <h1>404 - Page Not Found</h1>
  </div>
);

export default App;
