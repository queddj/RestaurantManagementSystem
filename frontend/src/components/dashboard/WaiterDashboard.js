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
      const response = await fetch("http://localhost:8080/api/orders");
      if (response.ok) {
        const orders = await response.json();
        setPendingOrders(orders.filter(o => o.status === "PENDING"));
      }
    } catch (error) {
      console.error("Error fetching orders:", error);
    }
  };

  const handleConfirmOrder = async (orderId) => {
    try {
      const response = await fetch(
        `http://localhost:8080/api/orders/confirm/${orderId}`,
        { method: "PUT" }
      );
      if (response.ok) fetchPendingOrders();
    } catch (error) {
      console.error("Confirmation failed:", error);
    }
  };

  // Existing request fetching logic
  const fetchActiveRequests = async () => { /* ... */ };
  const clearRequest = async (id) => { /* ... */ };

  return (
    <div>
      <h1>Waiter Dashboard</h1>
      
      {/* Order Confirmation Section */}
      <h2>Orders Needing Confirmation</h2>
      {pendingOrders.length > 0 ? (
        pendingOrders.map((order) => (
          <div key={order.orderId} style={{ marginBottom: "1rem" }}>
            Order #{order.orderId} ({order.orderItems.length} items)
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

      {/* Existing Waiter Requests Section */}
      <h2>Active Waiter Requests</h2>
      <ul>{/* ... existing request list ... */}</ul>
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
