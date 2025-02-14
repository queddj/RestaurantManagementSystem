import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom'; // Import useNavigate for navigation

function Login({ handleLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const navigate = useNavigate(); // Initialise navigation  

  const handleLoginClick = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post('http://localhost:8080/api/auth/login', {
        username,
        password
      });

      if (response.data.success) {
        const { role } = response.data;
        handleLogin(role);
      } else {
        setErrorMessage('Invalid login credentials.');
      }
    } catch (error) {
      setErrorMessage('Login failed. Please try again.');
    }
  };
  

  return (
    <div>
      <h1>Login</h1>
      <form onSubmit={handleLoginClick}>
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
        <button type="submit">Login</button>
      </form>

      {errorMessage && <p>{errorMessage}</p>}

        {/* Waiter Login Button */}
        <button onClick={() => navigate('/waiter-login')} style={{ marginTop: '10px' }}>
        Waiter Login
        </button>
    </div>
  );
}

export default Login;
