import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

/**
 * @component
 * @description This component allows staff members to log in to the system,
 * and also provides an option for new customers to register as temporary guest users.
 * It handles the authentication process for staff and the creation of temporary guest accounts for customers.
 *
 * @param {Object} props - The props object containing the handlelogin function.
 * @param {function} props.handleLogin - A function to handle login, which is called after a successful login to update the user's session. This function comes from app.js.
 *
 * @returns {React.Element} The rendered Login component with a login form and buttons for guest registration and staff user creation.
 */
function Login({ handleLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();

  /**
   * @function
   * @description Handles the login process for staff members. It sends the username and password to the backend API
   * for validation. On success, it stores session data in `localStorage`, calls the `handleLogin` function,
   * and navigates to the dashboard. On failure, it displays an error message.
   *
   * @param {Object} e - The event object from the form submission.
   */
  const handleLoginClick = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "http://localhost:8080/api/auth/login",
        { username, password }
      );
      if (response.data.success) {
        const { role } = response.data;
        // Store user session data
        localStorage.setItem("role", role);
        localStorage.setItem("username", username);
        localStorage.setItem("workerId", response.data.workerID);
        handleLogin(role);
        navigate("/dashboard");
      } else {
        setErrorMessage("Invalid login credentials.");
      }
    } catch (error) {
      setErrorMessage("Login failed. Please try again.");
    }
  };

  /**
   * @function
   * @description Handles the creation of a new guest customer account. It sends a POST request to the backend
   * to create a new customer, then stores the session data for the new guest customer and navigates to the dashboard.
   */
  const handleNewCustomerClick = async () => {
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

      // Set guest customer session data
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
    <div className="main-container">
      {/* Navigation bar */}
      <nav className="navbar">
        <div className="navbar-container">
          <a href="/" className="navbar-logo">
            Menu
          </a>
          <ul className="navbar-menu">
            <li>
              <a href="/" className="nav-link">
                Home
              </a>
            </li>
            <li>
              <Link to="/dashboard" className="nav-link">
                Dashboard
              </Link>
            </li>
            <li>
              <a href="/register" className="nav-link">
                Register
              </a>
            </li>
          </ul>
        </div>
      </nav>

      {/* Login Form */}
      <div className="login-container">
        <div className="login-box">
          <h2>Login</h2>
          <form onSubmit={handleLoginClick}>
            <div className="form-group">
              <label>Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="btn">
              Login
            </button>
          </form>
          {errorMessage && <p className="error-message">{errorMessage}</p>}

          {/* Guest customer registration */}
          <button className="new-customer-btn" onClick={handleNewCustomerClick}>
            I am a new customer
          </button>

          {/* Staff registration link */}
          <button
            className="new-customer-btn"
            onClick={() => navigate("/register")}
          >
            Create New User
          </button>
        </div>
      </div>

      {/* Embedded CSS */}
      <style>{`
        @import url('https://fonts.googleapis.com/css?family=Poppins:400,500,600,700,800,900');
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Poppins', sans-serif; background-color: #1f2029; color: #c4c3ca; display: flex; flex-direction: column; align-items: center; height: 100vh; justify-content: flex-start; padding-top: 20px; }

        .navbar {
          width: 100%;
          background-color: #181920;
          padding: 15px 0;
          position: fixed;
          top: 0;
          left: 0;
          display: flex;
          justify-content: center;
          z-index: 1000;
        }

        .navbar-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
          width: 80%;
          max-width: 1200px;
        }

        .navbar-logo {
          font-size: 22px;
          font-weight: bold;
          color: #ffeba7;
          text-decoration: none;
        }

        .navbar-menu {
          display: flex;
          list-style: none;
          gap: 20px;
        }

        .nav-link {
          color: #c4c3ca;
          text-decoration: none;
          transition: color 0.3s ease;
        }

        .nav-link:hover {
          color: #ffeba7;
        }

        .login-container {
          display: flex;
          justify-content: center;
          align-items: flex-start;
          width: 100%;
          height: 100%;
          margin-top: 70px;
        }

        .login-box {
          background: #2a2b38;
          padding: 40px;
          border-radius: 6px;
          box-shadow: 0px 10px 30px rgba(0, 0, 0, 0.3);
          text-align: center;
          width: 350px;
          margin-top: 30px;
        }

        .form-group {
          margin-bottom: 15px;
          text-align: left;
        }

        .form-group label {
          display: block;
          margin-bottom: 5px;
        }

        .form-group input {
          width: 100%;
          padding: 10px;
          border-radius: 4px;
          border: none;
          background-color: #1f2029;
          color: #c4c3ca;
        }

        .btn {
          width: 100%;
          padding: 10px;
          border-radius: 4px;
          background-color: #ffeba7;
          color: #102770;
          font-size: 16px;
          cursor: pointer;
          border: none;
          margin-top: 15px;
        }

        .btn:hover {
          background-color: #102770;
          color: #ffeba7;
        }

        .new-customer-btn {
          width: 100%;
          padding: 10px;
          border-radius: 4px;
          background-color: #c4c3ca;
          color: #102770;
          font-size: 16px;
          cursor: pointer;
          border: none;
          margin-top: 20px;
        }

        .new-customer-btn:hover {
          background-color: #102770;
          color: #ffeba7;
        }

        .error-message {
          color: red;
          margin-top: 10px;
        }
      `}</style>
    </div>
  );
}

export default Login;
