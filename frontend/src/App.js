import React, { useState } from "react"; 
import { BrowserRouter as Router, Route, Routes, Link, useNavigate } from "react-router-dom";
import { BasketProvider } from "./BasketContext";
import Menu from "./components/menu/Menu";
import Basket from "./Basket";
import Login from "./components/authentication/authentication";
import WaiterDashboard from "./components/dashboard/WaiterDashboard";
import KitchenDashboard from "./components/dashboard/KitchenStaffDashboard";
import CustomerDashboard from "./components/dashboard/CustomerDashboard";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState(""); // "WAITER", "KITCHEN_STAFF", or "CUSTOMER"

<<<<<<< HEAD
	const handleLogin = (role) => {
	  if (role) {
	    setIsLoggedIn(true);
	    setUserRole(role);
	  } else {
	    setIsLoggedIn(false);
	    setUserRole(""); // Ensure userRole is reset for bypass login
	  }
	};
	  
	  return (
	      <BasketProvider>
	        <Router>
	          <Navbar isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} userRole={userRole} />
	          <Routes>
	            {/* Default page is the Menu */}
	            <Route path="/" element={<Menu />} />
	            <Route path="/basket" element={<Basket />} />
	            <Route path="/login" element={<LoginWithBypass handleLogin={handleLogin} />} />
=======
  const handleLogin = (role) => {
    setIsLoggedIn(true);
    setUserRole(role);
  };
>>>>>>> 66ac9026 (Fix Customer Dashboard Call Waiter functionality (issue #6). Currently works with hardcoded data.)

  return (
    <BasketProvider>
      <Router>
        <Navbar isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} userRole={userRole} />
        <Routes>
          <Route path="/" element={<Menu />} />
          <Route path="/basket" element={<Basket />} />
          <Route path="/login" element={<LoginWithBypass handleLogin={handleLogin} />} />

          {/* Show Dashboard only if logged in */}
          {isLoggedIn && userRole === "WAITER" && <Route path="/dashboard" element={<WaiterDashboard />} />}
          {isLoggedIn && userRole === "KITCHEN_STAFF" && <Route path="/dashboard" element={<KitchenDashboard />} />}
          
          {/* Customer Dashboard should be accessible only if logged in as customer */}
          {isLoggedIn && userRole === "CUSTOMER" && (
            <Route path="/customer-dashboard" element={<CustomerDashboard />} />
          )}
        </Routes>
      </Router>
    </BasketProvider>
  );
}

// Update Navbar to include Customer Dashboard Link
function Navbar({ isLoggedIn, setIsLoggedIn, userRole }) {
	const navigate = useNavigate(); // Allows redirection

  	const handleLogout = () => {
    	setIsLoggedIn(false);
	    navigate("/"); // Redirect to menu after logout
  	};
	
	return (
    <nav style={{ padding: "10px", textAlign: "center", borderBottom: "1px solid #ccc" }}>
      <Link to="/" style={{ margin: "10px" }}>Menu</Link>
      <Link to="/basket" style={{ margin: "10px" }}>Basket</Link>

      {/* Show Customer Dashboard Link only if logged in as customer */}
      {isLoggedIn && userRole === "CUSTOMER" && (
        <Link to="/customer-dashboard" style={{ margin: "10px" }}>Customer Dashboard</Link>
      )}

      {!isLoggedIn ? (
        <Link to="/login" style={{ margin: "10px" }}>Login</Link>
      ) : (
        <>
          {(userRole === "WAITER" || userRole === "KITCHEN_STAFF") && (
            <Link to="/dashboard" style={{ margin: "10px" }}>Dashboard</Link>
          )}
		  <button 
		    onClick={handleLogout} 
		    style={{ margin: "10px", padding: "5px 10px", cursor: "pointer" }}
		  >
		    Logout
		  </button>
        </>
      )}
    </nav>
  );
}

// Bypass Login for Testing
function LoginWithBypass({ handleLogin }) {
  const navigate = useNavigate();

  const handleLoginSuccess = (role) => {
    handleLogin(role); // Set user role
    navigate("/"); // Redirect to Menu after login
  };

  const handleBypassLogin = () => {
    handleLogin(null); // Pass null instead of an empty string
    navigate("/"); // Redirect to Menu after bypassing login
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <Login handleLogin={handleLoginSuccess} />
      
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
