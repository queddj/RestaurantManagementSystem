import React, { useState, useEffect } from "react";

const KitchenStaffDashboard = () => {
  const [orders, setOrders] = useState([]);

  // Fetch orders every 5 seconds
  useEffect(() => {
    fetchOrders();
    const interval = setInterval(fetchOrders, 5000);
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

  // Kitchen staff confirms an order if it's still PENDING or CONFIRMED
  const handleKitchenConfirm = async (orderId) => {
    try {
      const response = await fetch(
        `http://localhost:8080/api/orders/confirm/kitchen/${orderId}`,
        { method: "PUT" }
      );
      if (response.ok) {
        fetchOrders();
      } else {
        console.error("Failed to confirm order", response);
      }
    } catch (error) {
      console.error("Kitchen confirmation failed:", error);
    }
  };

  // Kitchen marks an order as ready (only available when order is IN_PROGRESS)
  const handleOrderReady = async (orderId) => {
    try {
      const response = await fetch(
        `http://localhost:8080/api/orders/ready/${orderId}`,
        { method: "PUT" }
      );
      if (response.ok) {
        fetchOrders();
      } else {
        console.error("Failed to mark order as ready", response);
      }
    } catch (error) {
      console.error("Order readiness update failed:", error);
    }
  };

  return (
    <div>
      <h1>Kitchen Staff Dashboard</h1>
      
      {/* Orders Section */}
      <h2>Orders</h2>
      {orders.length > 0 ? (
        orders.map((order) => (
          <div
            key={order.orderId}
            style={{ marginBottom: "1rem", border: "1px solid #ccc", padding: "1rem" }}
          >
            <p>
              <strong>Order #{order.orderId}</strong> - Status: {order.status}
            </p>
            {/* If order is PENDING or CONFIRMED, allow kitchen staff to confirm it */}
            {(order.status === "PENDING" || order.status === "CONFIRMED") && (
              <button
                onClick={() => handleKitchenConfirm(order.orderId)}
                disabled={order.kitchenConfirmed}
                style={
                  order.kitchenConfirmed
                    ? { backgroundColor: "grey", cursor: "not-allowed", padding: "8px 16px", border: "none", borderRadius: "5px" }
                    : { padding: "8px 16px", cursor: "pointer" }
                }
              >
                {order.kitchenConfirmed ? "Order Confirmed" : "Confirm Order"}
              </button>
            )}
            {/* If order is IN_PROGRESS, show a button to mark as ready */}            
            {order.status === "IN_PROGRESS" && (
              <button
                onClick={() => handleOrderReady(order.orderId)}
                style={{ padding: "8px 16px", cursor: "pointer" }}
              >
                Mark as Ready
              </button>
            )}
          </div>
        ))
      ) : (
        <p>No orders available.</p>
      )}
    </div>
  );
};

export default KitchenStaffDashboard;
