import React, { useState, useEffect } from "react";

const WaiterDashboard = () => {
  const [activeRequests, setActiveRequests] = useState([]);
  const [orders, setOrders] = useState([]);
  const [orderTimes, setOrderTimes] = useState({});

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
        // Fetch corresponding order times for each order
        const times = {};
        await Promise.all(
          allOrders.map(async (order) => {
            try {
              const res = await fetch(`http://localhost:8080/api/order-times/${order.orderId}`);
              if (res.ok) {
                const timeData = await res.json();
                times[order.orderId] = timeData;
              }
            } catch (err) {
              console.error("Error fetching order time for order", order.orderId, err);
            }
          })
        );
        setOrderTimes(times);
      }
    } catch (error) {
      console.error("Error fetching orders:", error);
    }
  };

  // Waiter confirms an order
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

  // Waiter marks an order as delivered (only when order is IN_PROGRESS)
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

  // Compute relative time from a timestamp string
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

  // Get the most recent update time from order time data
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
      <h1>Waiter Dashboard</h1>
      
      {/* Orders Section */}
      <h2>Orders</h2>
      {orders.length > 0 ? (
        orders.map((order) => {
          let button = null;
          if (order.status === "IN_PROGRESS") {
            button = (
              <button onClick={() => handleCompleteOrder(order.orderId)} style={{ padding: "8px 16px", cursor: "pointer" }}>
                Mark as Delivered
              </button>
            );
          } else if (order.status === "PENDING" || order.status === "CONFIRMED") {
            const label = order.status === "CONFIRMED" && !order.waiterConfirmed ? "Confirm Order (Confirmed by kitchen staff)" : "Confirm Order";
            button = (
              <button
                onClick={() => handleWaiterConfirm(order.orderId)}
                disabled={order.waiterConfirmed}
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
          
          const orderTime = orderTimes[order.orderId];
          return (
            <div key={order.orderId} style={{ marginBottom: "1rem", border: "1px solid #ccc", padding: "1rem" }}>
              <p>
                <strong>Order #{order.orderId}</strong> - Status:{" "}
                {order.status === "CONFIRMED" && !order.waiterConfirmed ? "Confirmed by kitchen staff" : order.status}
              </p>
              {button}
              <div style={{ marginTop: "0.5rem", fontSize: "0.9rem", color: "#555" }}>
                <p>
                  <em>Order Placed:</em>{" "}
                  {orderTime ? getRelativeTime(orderTime.orderPlacedTime) : "Loading..."}
                </p>
                <p>
                  <em>Last Update:</em>{" "}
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
