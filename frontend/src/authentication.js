// Login function.
const login = async (username, password) => {
  try {
    // Send a POST request to the login API endpoint
    const response = await fetch('BACKEND API HERE', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        username: username,
        password: password,
      }),
    });

    // Parse the response to get the data
    const data = await response.json();

    // If a token is returned, store it in localStorage
    if (data.token) {
      localStorage.setItem('authToken', data.token);
      return true; // Login was successful
    } else {
      return false; // Invalid credentials or some error
    }
  } catch (error) {
    console.error('Error during login:', error);
    return false; // Something went wrong during the request
  }
};

// Logout function
const logout = () => {
  // Remove the token from localStorage to log the user out
  localStorage.removeItem('authToken');
};

export { login, logout };
