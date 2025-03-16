import React from "react";
import { useNavigate } from "react-router-dom";

const ManagerDashboard = () => {
  const navigate = useNavigate();

  const handleRegisterClick = () => {
    navigate("/register");
  };

  return (
    <div>
      <h1>Manager Dashboard</h1>
      <h2>Management Options</h2>
      <div style={{ marginBottom: "1rem" }}>
        <p>Register a new user for the system</p>
        <button
          onClick={handleRegisterClick}
          style={{
            marginTop: "10px",
            padding: "10px 20px",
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
          Register New User
        </button>
      </div>
    </div>
  );
};

export default ManagerDashboard;
