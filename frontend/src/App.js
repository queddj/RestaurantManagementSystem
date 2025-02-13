import React, { useState } from "react";
import Menu from "./customerMenu"; // Menu component for all users to see
import Login from "./authentication"; // Login component for waiters and kitchen staff
import { BrowserRouter as Router, Route, Navigate, Routes } from "react-router-dom";

function App() {
  // const [isLoggedIn, setIsLoggedIn] = useState(false);
  // const [userRole, setUserRole] = useState(""); // can be "waiter", "kitchen staff", or ""

  // // Function to handle login
  // const handleLogin = (role) => {
  //   setIsLoggedIn(true);
  //   setUserRole(role);
  // };

  // // Function to handle logout
  // const handleLogout = () => {
  //   setIsLoggedIn(false);
  //   setUserRole("");
  // };

  // return (
  //   <Router>
  //     <div>
  //       {/* Conditional rendering based on login status */}
  //       {!isLoggedIn ? (
  //         // Show the login page if not logged in
  //         <Login handleLogin={handleLogin} />
  //       ) : (
  //         // Temporary placeholder: Redirect to menu
  //         <Navigate to="/" />
  //       )}

  //       {/* Always show the menu, accessible to everyone */}
  //       <Routes>
  //         <Route path="/" element={<Menu />} />
  //       </Routes>
  //     </div>
  //   </Router>
  // );

  


  // To avoid logging in
  return <Menu />;
}

export default App;
