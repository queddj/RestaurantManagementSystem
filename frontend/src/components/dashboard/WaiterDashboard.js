import React, { useState, useEffect } from "react";

const WaiterDashboard = () => {
  const [activeRequests, setActiveRequests] = useState([]);

  useEffect(() => {
    fetchActiveRequests();
    const interval = setInterval(fetchActiveRequests, 5000); // Refresh every 5 sec
    return () => clearInterval(interval);
  }, []);

  const fetchActiveRequests = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/waiter-requests/active");
      if (response.ok) {
        const data = await response.json();
        setActiveRequests(data);
      }
    } catch (error) {
      console.error("Error fetching active requests:", error);
    }
  };

  const clearRequest = async (id) => {
    try {
      await fetch(`http://localhost:8080/api/waiter-requests/clear/${id}`, {
        method: "DELETE",
      });
      fetchActiveRequests();
    } catch (error) {
      console.error("Error clearing request:", error);
    }
  };

  return (
    <div>
      <h1>Waiter Dashboard</h1>
      <h2>Active Waiter Requests</h2>
      <ul>
        {activeRequests.length > 0 ? (
          activeRequests.map((request) => (
            <li key={request.id}>
              {request.username} (User ID: {request.userId}) needs a waiter!
              <button onClick={() => clearRequest(request.id)}>Mark as Done</button>
            </li>
          ))
        ) : (
          <p>No active requests.</p>
        )}
      </ul>
    </div>
  );
};

export default WaiterDashboard;
