import React, { useState, useEffect } from "react";

const WaiterDashboard = () => {
  const [activeRequests, setActiveRequests] = useState([]);
  const [pendingOrders, setPendingOrders] = useState([]);

  // Fetch both requests and orders
  useEffect(() => {
    fetchActiveRequests();
    fetchPendingOrders();
    const interval = setInterval(() => {
      fetchActiveRequests();
      fetchPendingOrders();
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchPendingOrders = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/orders/pending");
      if (response.ok) {
        const orders = await response.json();
        setPendingOrders(orders);
      }
    } catch (error) {
      console.error("Error fetching pending orders:", error);
    }
  };

  // When a waiter confirms an order, call the waiter confirmation endpoint
  const handleConfirmOrder = async (orderId) => {
    try {
      const response = await fetch(
        `http://localhost:8080/api/orders/confirm/waiter/${orderId}`,
        { method: "PUT" }
      );
      if (response.ok) {
        // Refresh pending orders after confirmation
        fetchPendingOrders();
      } else {
        console.error("Failed to confirm order", response);
      }
    } catch (error) {
      console.error("Confirmation failed:", error);
    }
  };

  // Fetch active waiter requests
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

  // Clear a waiter request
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
      
      {/* Order Confirmation Section */}
      <h2>Orders Needing Confirmation</h2>
      {pendingOrders.length > 0 ? (
        pendingOrders.map((order) => (
          <div key={order.orderId} style={{ marginBottom: "1rem" }}>
            Order #{order.orderId} ({order.orderItems ? order.orderItems.length : 0} items)
            <button 
              onClick={() => handleConfirmOrder(order.orderId)}
              style={{ marginLeft: "1rem" }}
            >
              Confirm
            </button>
          </div>
        ))
      ) : (
        <p>No orders needing confirmation</p>
      )}

      {/* Active Waiter Requests Section */}
      <h2>Active Waiter Requests</h2>
      {activeRequests.length > 0 ? (
        <ul>
          {activeRequests.map((request) => (
            <li key={request.id}>
              {request.username} (User ID: {request.userId}) needs a waiter!
              <button onClick={() => clearRequest(request.id)}>Mark as Done</button>
            </li>
          ))}
        </ul>
      ) : (
        <p>No active requests.</p>
      )}
    </div>
  );
};

export default WaiterDashboard;

/*  const [activeRequests, setActiveRequests] = useState([]);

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

export default WaiterDashboard;*/
