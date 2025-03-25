import React, { useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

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
    <div className="register-container">
      <div className="register-box">
        <h2>Register new worker</h2>
        <div>{message && <p>{message}</p>}</div>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Username</label>
            <input
              type="text"
              name="username"
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Role</label>
            <select name="role" onChange={handleChange}>
              <option value="CUSTOMER">Customer</option>
              <option value="WAITER">Waiter</option>
              <option value="KITCHEN_STAFF">Kitchen staff</option>
              <option value="MANAGER">Manager</option>
            </select>
          </div>
          <button type="submit" className="btn">Register new worker</button>
          <button type="button" className="cancel-btn" onClick={onClose}>
            Cancel
          </button>
        </form>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css?family=Poppins:400,500,600,700,800,900');
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Poppins', sans-serif; background-color: #007bff; color: #ffffff; display: flex; flex-direction: column; align-items: center; height: 100vh; justify-content: flex-start; padding-top: 20px; }

        .top-buttons {
          position: fixed;
          top: 20px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          gap: 20px;
          z-index: 10;
        }

        .btn {
          background-color: #ffeba7;
          color: #102770;
          font-size: 16px;
          padding: 10px 20px;
          border-radius: 6px;
          cursor: pointer;
          border: none;
        }

        .btn:hover {
          background-color: #102770;
          color: #ffeba7;
        }

        .register-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 100%;
          padding-top: 100px;
        }

        .register-box {
          background: #2a2b38;
          padding: 40px;
          border-radius: 6px;
          box-shadow: 0px 10px 30px rgba(0, 0, 0, 0.3);
          text-align: center;
          width: 350px;
        }

        h2 {
          color: #ffeba7;
        }

        .form-group {
          margin-bottom: 15px;
          text-align: left;
        }

        .form-group label {
          display: block;
          margin-bottom: 5px;
        }

        .form-group input,
        .form-group select {
          width: 100%;
          padding: 10px;
          border-radius: 4px;
          border: none;
          background-color: #1f2029;
          color: #c4c3ca;
        }

        .cancel-btn {
          width: 100%;
          padding: 10px;
          border-radius: 4px;
          background-color: #c4c3ca;
          color: #102770;
          font-size: 16px;
          cursor: pointer;
          border: none;
          margin-top: 10px;
        }

        .cancel-btn:hover {
          background-color: #102770;
          color: #ffeba7;
        }

        p {
          color: red;
          margin-top: 10px;
        }
      `}</style>
    </div>
  );
};

export default Register;
