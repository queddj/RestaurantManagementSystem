import React, { useState, useEffect } from "react";

const WaiterDashboard = () => {
  const [activeRequests, setActiveRequests] = useState([]);
  const [orders, setOrders] = useState([]);

  // Poll for orders and active requests every 5 seconds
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

  // Waiter confirms an order (if it's PENDING or if kitchen has already confirmed and status is CONFIRMED)
  const handleWaiterConfirm = async (orderId) => {
    try {
      const response = await fetch(`http://localhost:8080/api/orders/confirm/waiter/${orderId}`, {
        method: "PUT",
      });
      if (response.ok) {
        fetchOrders();
      } else {
        console.error("Failed to confirm order", response);
      }
    } catch (error) {
      console.error("Waiter confirmation failed:", error);
    }
  };

  // Waiter marks an order as delivered (only when order status is IN_PROGRESS)
  const handleCompleteOrder = async (orderId) => {
    try {
      const response = await fetch(`http://localhost:8080/api/orders/complete/${orderId}`, {
        method: "PUT",
      });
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
        orders.map((order) => {
          // Determine button label and disabled state for confirmation:
          // - If order.status is "PENDING" or "CONFIRMED" and waiter hasn't confirmed yet, show "Confirm Order".
          //   If the waiter has already confirmed, disable the button.
          // - If the order is "IN_PROGRESS", show "Mark as Delivered".
          let button = null;
          if (order.status === "IN_PROGRESS") {
            button = (
              <button
                onClick={() => handleCompleteOrder(order.orderId)}
                style={{ padding: "8px 16px", cursor: "pointer" }}
              >
                Mark as Delivered
              </button>
            );
          } else if (order.status === "PENDING" || order.status === "CONFIRMED") {
            // For display purposes, if the order is CONFIRMED and the waiter hasn't confirmed yet, show a label
            const label =
              order.status === "CONFIRMED" && !order.waiterConfirmed
                ? "Confirm Order (Confirmed by kitchen staff)"
                : "Confirm Order";
            button = (
              <button
                onClick={() => handleWaiterConfirm(order.orderId)}
                disabled={order.waiterConfirmed} // disable if already confirmed by waiter
                style={
                  order.waiterConfirmed
                    ? { backgroundColor: "grey", cursor: "not-allowed", padding: "8px 16px", border: "none", borderRadius: "5px" }
                    : { padding: "8px 16px", cursor: "pointer" }
                }
              >
                {order.waiterConfirmed ? "Order Confirmed" : label}
              </button>
            );
          }
          
          return (
            <div key={order.orderId} style={{ marginBottom: "1rem", border: "1px solid #ccc", padding: "1rem" }}>
              <p>
                <strong>Order #{order.orderId}</strong> - Status:{" "}
                {order.status === "CONFIRMED" && !order.waiterConfirmed ? "Confirmed by kitchen staff" : order.status}
              </p>
              {button}
            </div>
          );
        })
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
