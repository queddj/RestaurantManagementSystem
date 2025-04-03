import React, { useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

const Register = ({ onClose }) => {
  // Stores all the information typed into the form
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    role: "",
  });

  const [message, setMessage] = useState("");
  const [validated, setValidated] = useState(false);
  // Remember which fields the user has clicked into (for showing errors)
  const [touchedFields, setTouchedFields] = useState({
    username: false,
    password: false,
    role: false,
  });

  // Update form data when user types in any field
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Remember when a field is clicked into (to show errors if left empty)
  const handleBlur = (e) => {
    setTouchedFields({ ...touchedFields, [e.target.name]: true });
  };

  // Handles what happens after a user clicks the Register button
  const handleSubmit = async (e) => {
    e.preventDefault();
    setValidated(true);
  
    // Show errors for all empty fields
    setTouchedFields({ username: true, password: true, role: true });
  
    // Don't proceed if any field is empty
    if (!formData.username || !formData.password || !formData.role) return;
  
    setMessage("");
    try {
      // Check if username is already taken
      const users = await axios.get("http://localhost:8080/api/auth/usernames");
      if (users.data.includes(formData.username)) {
        setMessage("Username taken.");
        return;
      }
  
      // Send registration data to the server
      const response = await axios.post(
        "http://localhost:8080/api/auth/register",
        formData
      );
  
      if (response.data.success) {
        setMessage("User registered successfully");
        sessionStorage.clear(); // Clear any saved login info
      } else {
        setMessage("Registration failed. Please try again.");
      }
    } catch (error) {
      setMessage("Something went wrong. Please try again later.");
    }
  };

  // Reset form and close if Cancel is clicked
  const handleCancel = () => {
    setFormData({ username: "", password: "", role: "" }); // Clear form
    setValidated(false); // Hide error messages
    setTouchedFields({ username: false, password: false, role: false }); // Reset touched fields
    setMessage(""); // Clear status messages
    if (onClose) onClose();
  };

  return (
    <div className="register-container">
      <div className="register-box">
        <h2>Register</h2>
        {/* Show success/error messages here */}
        <div>{message && <p>{message}</p>}</div>
        
        <form className="row g-3 needs-validation" noValidate onSubmit={handleSubmit}>
          
          {/* Username input box */}
          <div className="col-md-6">
            <label htmlFor="username" className="form-label">Username</label>
            <input
              type="text"
              // Add red border if field is empty after clicking
              className={`form-control ${validated && !formData.username ? "is-invalid" : ""}`}
              id="username"
              name="username"
              value={formData.username}
              onChange={handleChange}
              onBlur={handleBlur}
              required
            />
            {/* Show error message under username if empty */}
            {validated && !formData.username && touchedFields.username && (
              <div className="invalid-feedback">Please choose a username.</div>
            )}
          </div>

          {/* Password input box */}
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
            {/* Show error message under password if empty */}
            {validated && !formData.password && touchedFields.password && (
              <div className="invalid-feedback">Please provide a password.</div>
            )}
          </div>

          {/* Dropdown to select user type */}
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
            {/* Show error message if no role is selected */}
            {validated && !formData.role && touchedFields.role && (
              <div className="invalid-feedback">Please select a role.</div>
            )}
          </div>

          {/* Submit and Cancel buttons */}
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

      {/* CSS styling */}
      <style>{`
        /* Import a nice font */
        @import url('https://fonts.googleapis.com/css?family=Poppins:400,500,600,700,800,900');
        
        /* Basic page styling */
        body { 
          background-color: #1f2029; /* Dark background */
          color: #ffffff;  /* White text */
        }

        /* Button styling */
        .btn {
          background-color: #ffeba7; /* Yellow background */
          color: #102770; /* Dark blue text */
          font-size: 16px;
          padding: 10px 20px;
          border-radius: 6px;
          cursor: pointer;
          border: none;
        }

        /* Button color change on hover */
        .btn:hover {
          background-color: #102770; /* Dark blue background */
          color: #ffeba7; /* Yellow text */
        }

        /* Center the registration box */
        .register-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 100%;
          padding-top: 100px; /* Space from top */
        }

        /* Style the registration white box */
        .register-box {
          background: #2a2b38; /* Dark gray background */
          padding: 40px;
          border-radius: 6px; /* Rounded corners */
          box-shadow: 0px 10px 30px rgba(0, 0, 0, 0.3); /* Shadow effect */
          text-align: center;
          width: 350px; /* Fixed width */
        }

        /* Title color */
        h2 {
          color: #ffeba7; /* Yellow text */
        }

        /* Input field styling */
        .form-group input,
        .form-group select {
          width: 100%;
          padding: 10px;
          border-radius: 4px;
          border: none;
          background-color: #1f2029; /* Dark background */
          color: #c4c3ca; /* Light gray text */
        }

        /* Special styling for Cancel button */
        .cancel-btn {
          width: 100%;
          padding: 10px;
          border-radius: 4px;
          background-color: #c4c3ca; /* Light gray background */
          color: #102770; /* Dark blue text */
          margin-top: 10px; /* Space above button */
        }

        /* Error message styling */
        p {
          color: red;
          margin-top: 10px;
        }

        /* Show validation error messages */
        .invalid-feedback {
          display: block;
        }
      `}</style>
    </div>
  );
};

export default Register;