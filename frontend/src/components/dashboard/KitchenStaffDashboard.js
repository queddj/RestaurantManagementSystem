import React, { useState, useEffect } from "react";

/**
 * KitchenStaffDashboard component provides the kitchen staff with an interface to view orders, confirm them, and notify waiters when the orders are ready.
 *
 * @component
 */
const KitchenStaffDashboard = () => {
  const [orders, setOrders] = useState([]);
  const [orderTimes, setOrderTimes] = useState({});

  useEffect(() => {
    fetchOrders();
    const interval = setInterval(fetchOrders, 5000);
    return () => clearInterval(interval);
  }, []);

  /**
   * Fetches orders from the server and their corresponding times, then updates the component state.
   *
   * @async
   * @function
   */
  const fetchOrders = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/orders/all");
      if (response.ok) {
        const allOrders = await response.json();
        setOrders(allOrders);
        const times = {};
        await Promise.all(
          allOrders.map(async (order) => {
            try {
              const res = await fetch(
                `http://localhost:8080/api/order-times/${order.orderId}`
              );
              if (res.ok) {
                const timeData = await res.json();
                times[order.orderId] = timeData;
              }
            } catch (error) {
              console.error(
                "Error fetching order time for order",
                order.orderId,
                error
              );
            }
          })
        );
        setOrderTimes(times);
      }
    } catch (error) {
      console.error("Error fetching orders:", error);
    }
  };

  /**
   * Confirms an order in the kitchen.
   *
   * This updates the order status to confirmed in the backend.
   *
   * @async
   * @function
   * @param {string} orderId - The ID of the order to be confirmed.
   */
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

  /**
   * Notifies waiters that the order is ready.
   *
   * This updates the order status in the backend to notify waiters.
   *
   * @async
   * @function
   * @param {string} orderId - The ID of the order to be marked as ready.
   */
  const handleNotifyReady = async (orderId) => {
    try {
      const response = await fetch(
        `http://localhost:8080/api/orders/notify-ready/${orderId}`,
        {
          method: "PUT",
        }
      );
      if (response.ok) {
        fetchOrders();
      } else {
        console.error("Failed to notify waiters", response);
      }
    } catch (error) {
      console.error("Notification failed:", error);
    }
  };

  /**
   * Computes the relative time from a timestamp to the current time.
   *
   * @function
   * @param {string} dateTimeStr - The timestamp string to compute the relative time for.
   * @returns {string} - The relative time in human-readable format (e.g., "5 minutes ago").
   */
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

  /**
   * Gets the last update type and time for an order.
   *
   * This checks various stages of the order (placed, confirmed, in-progress, delivered) and returns the last updated event.
   *
   * @function
   * @param {Object} orderTime - The order time data containing various timestamps.
   * @returns {Object} - The description of the last update event and the corresponding time.
   */
  const getLastUpdateInfo = (orderTime) => {
    const events = [
      { time: orderTime.orderPlacedTime, type: "placed" },
      { time: orderTime.orderConfirmedTime, type: "confirmed" },
      { time: orderTime.orderInProgressTime, type: "in-progress" },
      { time: orderTime.orderDeliveredTime, type: "delivered" },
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
      delivered: "Delivered",
    };

    return {
      description: eventLabels[lastEvent.type],
      time: lastEvent.time,
    };
  };

  return (
    <div className="dashboard-main">
      {/* Navbar */}
      <nav
        style={{
          backgroundColor: "#1f2029",
          padding: "15px",
          color: "white",
          textAlign: "center",
        }}
      >
        <h1 className="dashboard-title">Kitchen Staff Dashboard</h1>
      </nav>

      <div className="dashboard-container">
        <h2>Active Orders</h2>
        {orders.length > 0 ? (
          orders.map((order) => {
            let actionButton = null;
            if (order.status === "PENDING" || order.status === "CONFIRMED") {
              const label =
                order.status === "CONFIRMED" && !order.kitchenConfirmed
                  ? "Confirm Order (Confirmed by waiters)"
                  : "Confirm Order";
              actionButton = (
                <button
                  onClick={() => handleKitchenConfirm(order.orderId)}
                  disabled={order.kitchenConfirmed}
                  style={
                    order.kitchenConfirmed
                      ? {
                          backgroundColor: "grey",
                          cursor: "not-allowed",
                          padding: "8px 16px",
                          border: "none",
                          borderRadius: "5px",
                        }
                      : {
                          padding: "8px 16px",
                          cursor: "pointer",
                          backgroundColor: "#ffeba7",
                          color: "#102770",
                        }
                  }
                >
                  {order.kitchenConfirmed ? "Order Confirmed" : label}
                </button>
              );
            }

            // Add Notify Waiters button if order is IN_PROGRESS and not yet marked ready
            let notifyButton = null;
            if (order.status === "IN_PROGRESS" && !order.orderReady) {
              notifyButton = (
                <button
                  onClick={() => handleNotifyReady(order.orderId)}
                  style={{
                    padding: "8px 16px",
                    marginLeft: "10px",
                    cursor: "pointer",
                    backgroundColor: "#4BB543",
                    color: "white",
                  }}
                >
                  Notify Waiters
                </button>
              );
            }

            const orderTime = orderTimes[order.orderId];
            return (
              <div
                key={order.orderId}
                style={{
                  marginBottom: "1rem",
                  border: "1px solid #2a2b38",
                  padding: "1rem",
                  backgroundColor: "#2a2b38",
                  borderRadius: "8px",
                }}
              >
                <p style={{ color: "#ffeba7", marginBottom: "0.5rem" }}>
                  <strong>Order #{order.orderId}</strong> - Status:{" "}
                  {order.status}
                  {order.orderReady && (
                    <span
                      style={{
                        color: "#4BB543",
                        marginLeft: "10px",
                        fontWeight: "bold",
                      }}
                    >
                      (Ready)
                    </span>
                  )}
                </p>
                <div style={{ display: "flex", gap: "10px" }}>
                  {actionButton}
                  {notifyButton}
                </div>
                <div
                  style={{
                    marginTop: "0.5rem",
                    fontSize: "0.9rem",
                    color: "#c4c3ca",
                  }}
                >
                  <p>
                    <em>Order Placed:</em>{" "}
                    {orderTime
                      ? getRelativeTime(orderTime.orderPlacedTime)
                      : "Loading..."}
                  </p>
                  <p>
                    <em>Last Update:</em>{" "}
                    {orderTime
                      ? `${
                          getLastUpdateInfo(orderTime).description
                        } - ${getRelativeTime(
                          getLastUpdateInfo(orderTime).time
                        )}`
                      : "Loading..."}
                  </p>
                </div>
              </div>
            );
          })
        ) : (
          <p style={{ color: "#c4c3ca" }}>No orders available.</p>
        )}
      </div>

      {/* Embedded CSS to match CustomerDashboard */}
      <style>{`
        @import url('https://fonts.googleapis.com/css?family=Poppins:400,500,600,700,800,900');
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Poppins', sans-serif; background-color: #1f2029; color: #c4c3ca; }

        .dashboard-main {
          display: flex;
          flex-direction: column;
          align-items: center;
          min-height: 100vh;
        }

        .dashboard-container {
          padding: 20px;
          width: 100%;
          max-width: 800px;
        }

        button {
          border-radius: 4px;
          border: none;
          font-weight: 600;
          transition: all 0.3s ease;
        }

        button:hover {
          opacity: 0.9;
        }
      `}</style>
    </div>
  );
};

export default KitchenStaffDashboard;
