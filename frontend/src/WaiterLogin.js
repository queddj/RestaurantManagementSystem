import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function WaiterLogin({ handleLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();

  const handleWaiterLogin = async (e) => {
    e.preventDefault();

    if (!username || !password) {
      setErrorMessage("Please enter both username and password.");
      return;
    }

    try {
      const response = await axios.post("http://localhost:8080/api/auth/waiter-login", {
        username,
        password,
      });

      if (response.data.success) {
        handleLogin("waiter"); // Set role after successful login
        navigate("/waiter-dashboard");
      } else {
        setErrorMessage("Invalid login credentials or not authorised.");
      }
    } catch (error) {
      setErrorMessage("Waiter login failed. Please try again.");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Waiter Login</h1>
      <form onSubmit={handleWaiterLogin}>
        <div>
          <label>Username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>
        <div>
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <button type="submit">Login as Waiter</button>
      </form>

      {errorMessage && <p style={{ color: "red" }}>{errorMessage}</p>}

      <button
        style={{ marginTop: "10px", backgroundColor: "lightgray", border: "none", padding: "10px", cursor: "pointer" }}
        onClick={() => navigate("/customer-login")}
      >
        Back to Customer Login
      </button>
    </div>
  );
}

export default WaiterLogin;
