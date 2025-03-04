import React, { useState } from 'react';
import axios from 'axios';
import Register from './Register';

function Login({ handleLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [showRegister, setShowRegister] = useState(false);
  const [role, setRole] = useState(localStorage.getItem('role') || '');

  const handleLoginClick = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post('http://localhost:8080/api/auth/login', {
        username,
        password
      });

      if (response.data.success) {
        const { role } = response.data;

        localStorage.setItem('role', role);
        setRole(role);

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
      {!showRegister ? (
        <>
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
          {role === 'OWNER' && (
            <button onClick={() => setShowRegister(true)}>Register</button>
          )}
        </>
          // <button onClick={() => setShowRegister(true)}>Register</button> {/* Register Button */}
      ) : (
        <Register onClose={() => setShowRegister(false)} /> // Show Register Form
      )}
    </div>
  );
}

export default Login;
