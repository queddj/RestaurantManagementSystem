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
  const [validated, setValidated] = useState(false);
  const [touchedFields, setTouchedFields] = useState({
    username: false,
    password: false,
    role: false,
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleBlur = (e) => {
    setTouchedFields({ ...touchedFields, [e.target.name]: true });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setValidated(true);
  
    // Mark all fields as touched to show validation messages immediately
    setTouchedFields({ username: true, password: true, role: true });
  
    if (!formData.username || !formData.password || !formData.role) {
      return; // Stop if fields are empty
    }
  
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

  const handleCancel = () => {
    setFormData({ username: "", password: "", role: "" }); // Clear fields
    setValidated(false); // Reset validation state
    setTouchedFields({ username: false, password: false, role: false }); // Reset touched fields
    setMessage(""); // Clear messages
    if (onClose) onClose(); // Close modal if function provided
  };

  return (
    <div className="register-container">
      <div className="register-box">
        <h2>Register</h2>
        <div>{message && <p>{message}</p>}</div>
        <form className="row g-3 needs-validation" noValidate onSubmit={handleSubmit}>
          <div className="col-md-6">
            <label htmlFor="username" className="form-label">Username</label>
            <input
              type="text"
              className={`form-control ${validated && !formData.username ? "is-invalid" : ""}`}
              id="username"
              name="username"
              value={formData.username}
              onChange={handleChange}
              onBlur={handleBlur}
              required
            />
            {validated && !formData.username && touchedFields.username && (
              <div className="invalid-feedback">Please choose a username.</div>
            )}
          </div>

          <div className="col-md-6">
            <label htmlFor="password" className="form-label">Password</label>
            <input
              type="password"
              className={`form-control ${validated && !formData.password ? "is-invalid" : ""}`}
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              onBlur={handleBlur}
              required
            />
            {validated && !formData.password && touchedFields.password && (
              <div className="invalid-feedback">Please provide a password.</div>
            )}
          </div>

          <div className="col-md-6">
            <label htmlFor="role" className="form-label">Role</label>
            <select
              name="role"
              id="role"
              className={`form-select ${validated && !formData.role ? "is-invalid" : ""}`}
              value={formData.role}
              onChange={handleChange}
              onBlur={handleBlur}
              required
            >
              <option value="">Select a role</option>
              <option value="CUSTOMER">Customer</option>
              <option value="WAITER">Waiter</option>
              <option value="KITCHEN_STAFF">Kitchen staff</option>
              <option value="MANAGER">Manager</option>
            </select>
            {validated && !formData.role && touchedFields.role && (
              <div className="invalid-feedback">Please select a role.</div>
            )}
          </div>

          <div className="col-12">
            <button className="btn btn-primary" type="submit">
              Register new worker
            </button>
            <button type="button" className="cancel-btn btn" onClick={handleCancel}>
              Cancel
            </button>
          </div>
        </form>
      </div>
      <style>{`
        @import url('https://fonts.googleapis.com/css?family=Poppins:400,500,600,700,800,900');
        
        body { background-color: #1f2029; color: #ffffff;  }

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

        .invalid-feedback {
          display: block;
        }
      `}</style>

    </div>
  );
};

export default Register;
