import React, { useState, useEffect } from "react";

const KitchenStaffDashboard = () => {
  const [pendingOrders, setPendingOrders] = useState([]);

  useEffect(() => {
    fetchPendingOrders();
    const interval = setInterval(() => {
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

  const handleConfirmOrder = async (orderId) => {
    try {
      const response = await fetch(
        `http://localhost:8080/api/orders/confirm/kitchen/${orderId}`,
        { method: "PUT" }
      );
      if (response.ok) {
        fetchPendingOrders();
      } else {
        console.error("Failed to confirm order", response);
      }
    } catch (error) {
      console.error("Confirmation failed:", error);
    }
  };

  return (
    <div>
      <h1>Kitchen Dashboard</h1>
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
    </div>
  );
};

export default KitchenStaffDashboard;
