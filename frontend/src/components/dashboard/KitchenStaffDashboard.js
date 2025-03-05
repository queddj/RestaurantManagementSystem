import React, { useState, useEffect } from "react";

const KitchenStaffDashboard = () => {
  const [orders, setOrders] = useState([]);

  // Poll for orders every 5 seconds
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

  // Handler for kitchen staff confirming an order
  // This endpoint will update the order status to CONFIRMED if only one party has confirmed,
  // or to IN_PROGRESS if both have confirmed.
  const handleKitchenConfirm = async (orderId) => {
    try {
      const response = await fetch(`http://localhost:8080/api/orders/confirm/kitchen/${orderId}`, {
        method: "PUT",
      });
      if (response.ok) {
        fetchOrders();
      } else {
        console.error("Failed to confirm order", response);
      }
    } catch (error) {
      console.error("Kitchen confirmation failed:", error);
    }
  };

  return (
    <div>
      <h1>Kitchen Staff Dashboard</h1>
      
      {/* Orders Section */}
      <h2>Orders</h2>
      {orders.length > 0 ? (
        orders.map((order) => {
          // Only show the confirm button if the order is PENDING or CONFIRMED.
          // If the order is IN_PROGRESS (or higher), no button is shown because waiters handle delivery.
          let button = null;
          if (order.status === "PENDING" || order.status === "CONFIRMED") {
            const label =
              order.status === "CONFIRMED" && !order.kitchenConfirmed
                ? "Confirm Order (Confirmed by waiters)"
                : "Confirm Order";
            button = (
              <button
                onClick={() => handleKitchenConfirm(order.orderId)}
                disabled={order.kitchenConfirmed} // disable if already confirmed by kitchen staff
                style={
                  order.kitchenConfirmed
                    ? { backgroundColor: "grey", cursor: "not-allowed", padding: "8px 16px", border: "none", borderRadius: "5px" }
                    : { padding: "8px 16px", cursor: "pointer" }
                }
              >
                {order.kitchenConfirmed ? "Order Confirmed" : label}
              </button>
            );
          }
          
          return (
            <div key={order.orderId} style={{ marginBottom: "1rem", border: "1px solid #ccc", padding: "1rem" }}>
              <p>
                <strong>Order #{order.orderId}</strong> - Status:{" "}
                {order.status === "CONFIRMED" && !order.kitchenConfirmed ? "Confirmed by waiters" : order.status}
              </p>
              {button}
            </div>
          );
        })
      ) : (
        <p>No orders available.</p>
      )}
    </div>
  );
};

export default KitchenStaffDashboard;
