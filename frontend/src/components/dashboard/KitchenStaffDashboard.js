import React, { useState, useEffect } from "react";

const KitchenStaffDashboard = () => {
  const [orders, setOrders] = useState([]);
  const [orderTimes, setOrderTimes] = useState({});

  useEffect(() => {
    fetchOrders();
    const interval = setInterval(fetchOrders, 5000);
    return () => clearInterval(interval);
  }, []);

  // Fetch all orders and their corresponding order times
  const fetchOrders = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/orders");
      if (response.ok) {
        const allOrders = await response.json();
        setOrders(allOrders);
        const times = {};
        await Promise.all(
          allOrders.map(async (order) => {
            try {
              const res = await fetch(`http://localhost:8080/api/order-times/${order.orderId}`);
              if (res.ok) {
                const timeData = await res.json();
                times[order.orderId] = timeData;
              }
            } catch (error) {
              console.error("Error fetching order time for order", order.orderId, error);
            }
          })
        );
        setOrderTimes(times);
      }
    } catch (error) {
      console.error("Error fetching orders:", error);
    }
  };

  // Handler for kitchen staff confirming an order
  const handleKitchenConfirm = async (orderId) => {
    try {
      const response = await fetch(`http://localhost:8080/api/orders/confirm/kitchen/${orderId}`, { method: "PUT" });
      if (response.ok) {
        fetchOrders();
      } else {
        console.error("Failed to confirm order", response);
      }
    } catch (error) {
      console.error("Kitchen confirmation failed:", error);
    }
  };

  // Compute relative time with seconds for <1 minute
  const getRelativeTime = (dateTimeStr) => {
    if (!dateTimeStr) return "N/A";
    const now = new Date();
    const then = new Date(dateTimeStr);
    const diff = now - then; // difference in milliseconds
    
    const diffSeconds = Math.floor(diff / 1000);
    if (diffSeconds < 60) {
      return `${diffSeconds} second${diffSeconds !== 1 ? "s" : ""} ago`;
    }
    
    const diffMinutes = Math.floor(diff / (1000 * 60));
    if (diffMinutes < 60) {
      return `${diffMinutes} minute${diffMinutes !== 1 ? "s" : ""} ago`;
    }
    
    const diffHours = Math.floor(diff / (1000 * 60 * 60));
    if (diffHours < 24) {
      return `${diffHours} hour${diffHours !== 1 ? "s" : ""} ago`;
    }
    
    const diffDays = Math.floor(diff / (1000 * 60 * 60 * 24));
    return `${diffDays} day${diffDays !== 1 ? "s" : ""} ago`;
  };

  // Get last update type and time
  const getLastUpdateInfo = (orderTime) => {
    const events = [
      { time: orderTime.orderPlacedTime, type: "placed" },
      { time: orderTime.orderConfirmedTime, type: "confirmed" },
      { time: orderTime.orderInProgressTime, type: "in-progress" },
      { time: orderTime.orderDeliveredTime, type: "delivered" }
    ];

    let lastEvent = events[0];
    for (const event of events) {
      if (event.time && new Date(event.time) > new Date(lastEvent.time)) {
        lastEvent = event;
      }
    }

    const eventLabels = {
      placed: "Order Placed",
      confirmed: "Confirmed",
      "in-progress": "In Progress",
      delivered: "Delivered"
    };

    return {
      description: eventLabels[lastEvent.type],
      time: lastEvent.time
    };
  };

  return (
    <div>
      <h1>Kitchen Staff Dashboard</h1>
      
      {/* Orders Section */}
      <h2>Orders</h2>
      {orders.length > 0 ? (
        orders.map((order) => {
          let button = null;
          if (order.status === "PENDING" || order.status === "CONFIRMED") {
            const label = order.status === "CONFIRMED" && !order.kitchenConfirmed ? "Confirm Order (Confirmed by waiters)" : "Confirm Order";
            button = (
              <button
                onClick={() => handleKitchenConfirm(order.orderId)}
                disabled={order.kitchenConfirmed}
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
          const orderTime = orderTimes[order.orderId];
          return (
            <div key={order.orderId} style={{ marginBottom: "1rem", border: "1px solid #ccc", padding: "1rem" }}>
              <p>
                <strong>Order #{order.orderId}</strong> - Status:{" "}
                {order.status === "CONFIRMED" && !order.kitchenConfirmed ? "Confirmed by waiters" : order.status}
              </p>
              {button}
              <div style={{ marginTop: "0.5rem", fontSize: "0.9rem", color: "#555" }}>
                <p><em>Order Placed:</em> {orderTime ? getRelativeTime(orderTime.orderPlacedTime) : "Loading..."}</p>
                <p><em>Last Update:</em>{" "}
                  {orderTime ? (
                    <>
                      {getLastUpdateInfo(orderTime).description} -{" "}
                      {getRelativeTime(getLastUpdateInfo(orderTime).time)}
                    </>
                  ) : (
                    "Loading..."
                  )}
                </p>
              </div>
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
