import React, { useState } from "react";
import axios from "axios";

const Register = ({ onClose }) => {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    role: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const users = await axios.get("http://localhost:8080/api/auth/usernames");
      if (users.data.includes(formData.username)) {
        setMessage(users.data.message || "Username taken.");
        return;
      }

      const response = await axios.post(
        "http://localhost:8080/api/auth/register",
        formData
      );

      if (response.data.success) {
        setMessage("User registered successfully");
        sessionStorage.clear();
      } else {
        setMessage(response.data.message || "Registration failed.");
      }
    } catch (error) {
      setMessage("Error registering user.");
    }
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        marginTop: "50px",
      }}
    >
      <div>
        <h2>Register new worker</h2>
        <div>{message && <p>{message}</p>}</div>
        <form onSubmit={handleSubmit}>
          <div>
            <label>Username</label>
            <input
              type="text"
              name="username"
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label>Password</label>
            <input
              type="password"
              name="password"
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label>Role</label>
            <select name="role" onChange={handleChange}>
              <option value="CUSTOMER">Customer</option>
              <option value="WAITER">Waiter</option>
              <option value="KITCHEN_STAFF">Kitchen staff</option>
              <option value="MANAGER">Manager</option>
            </select>
          </div>
          <button type="submit">Register new worker</button>
          <button type="button" onClick={onClose}>
            Cancel
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;
