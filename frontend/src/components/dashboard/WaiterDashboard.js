import React, { useState, useEffect } from "react";

const WaiterDashboard = () => {
  const [activeRequests, setActiveRequests] = useState([]);
  const [orders, setOrders] = useState([]);

  	// Fetch orders and active requests every 5 seconds
    useEffect(() => {
      fetchOrders();
      fetchActiveRequests();
      const interval = setInterval(() => {
        fetchOrders();
        fetchActiveRequests();
      }, 5000);
      return () => clearInterval(interval);
    }, []);

    // Fetch all orders from the backend
    const fetchOrders = async () => {
      try {
        const response = await fetch("http://localhost:8080/api/orders");
        if (response.ok) {
          const allOrders = await response.json();
          setOrders(allOrders);
        }
      } catch (error) {
        console.error("Error fetching orders:", error);
      }
    };

    // Waiter confirms an order if it's still PENDING or CONFIRMED
    const handleWaiterConfirm = async (orderId) => {
      try {
        const response = await fetch(`http://localhost:8080/api/orders/confirm/waiter/${orderId}`, { method: "PUT" });
        if (response.ok) {
          fetchOrders();
        } else {
          console.error("Failed to confirm order", response);
        }
      } catch (error) {
        console.error("Waiter confirmation failed:", error);
      }
    };

    // Waiter marks an order as complete (only available when order is IN_PROGRESS)
    const handleCompleteOrder = async (orderId) => {
      try {
        const response = await fetch(`http://localhost:8080/api/orders/complete/${orderId}`, { method: "PUT" });
        if (response.ok) {
          fetchOrders();
        } else {
          console.error("Failed to complete order", response);
        }
      } catch (error) {
        console.error("Order completion failed:", error);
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
      
      {/* Orders Section */}
      <h2>Orders</h2>
      {orders.length > 0 ? (
        orders.map((order) => (
          <div key={order.orderId} style={{ marginBottom: "1rem", border: "1px solid #ccc", padding: "1rem" }}>
            <p>
              <strong>Order #{order.orderId}</strong> - Status: {order.status}
            </p>
            {/* If order is PENDING or CONFIRMED, let waiter confirm */}
            {(order.status === "PENDING" || order.status === "CONFIRMED") && (
              <button onClick={() => handleWaiterConfirm(order.orderId)}>
                Confirm Order
              </button>
            )}
            {/* If order is IN_PROGRESS, show a complete button */}
            {order.status === "IN_PROGRESS" && (
              <button onClick={() => handleCompleteOrder(order.orderId)}>
                Mark as Complete
              </button>
            )}
          </div>
        ))
      ) : (
        <p>No orders available.</p>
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
