import React, { useState, useEffect } from "react";

const WaiterDashboard = () => {
  const [activeRequests, setActiveRequests] = useState([]);
  const [orders, setOrders] = useState([]);
  const [orderTimes, setOrderTimes] = useState({});
  const [orderItems, setOrderItems] = useState({});
  const [expandedOrder, setExpandedOrder] = useState(null);

  useEffect(() => {
    fetchOrders();
    fetchActiveRequests();
    const interval = setInterval(() => {
      fetchOrders();
      fetchActiveRequests();
    }, 5000);
    return () => clearInterval(interval);
  }, []);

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

  const fetchOrderItems = async (orderId) => {
    if (orderItems.hasOwnProperty(orderId) && orderItems[orderId].length > 0) {
      setExpandedOrder(expandedOrder === orderId ? null : orderId);
      return;
    }
    try {
      console.log("Fetching order items for order", orderId);
      const response = await fetch(`http://localhost:8080/api/order-items/${orderId}`);
      if (response.ok) {
        const items = await response.json();
        setOrderItems((prev) => ({ ...prev, [orderId]: items }));
        setExpandedOrder(orderId);
      } else {
        console.error("Failed to fetch order items", response);
      }
    } catch (error) {
      console.error("Error fetching order items:", error);
    }
  };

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

  // Cancel a single order (updates its status to CANCELLED).
  const handleCancelOrder = async (orderId) => {
    try {
      const response = await fetch(`http://localhost:8080/api/orders/cancel/${orderId}`, {
        method: "PUT",
      });
      if (response.ok) {
        fetchOrders();
      } else {
        console.error("Failed to cancel order", response);
      }
    } catch (error) {
      console.error("Error cancelling order:", error);
    }
  };

  // Clear a single order from the system.
  const handleClearOrder = async (orderId) => {
    try {
      const response = await fetch(`http://localhost:8080/api/orders/${orderId}`, {
        method: "DELETE",
      });
      if (response.ok) {
        fetchOrders();
      } else {
        console.error("Failed to clear order", response);
      }
    } catch (error) {
      console.error("Error clearing order:", error);
    }
  };

  // Cancel all orders (set status to CANCELLED) regardless of current status.
  const handleCancelAllOrders = async () => {
    const confirmCancelAll = window.confirm("Are you sure you want to cancel all orders?");
    if (confirmCancelAll) {
      for (const order of orders) {
        if (order.status !== "CANCELLED") {
          await fetch(`http://localhost:8080/api/orders/cancel/${order.orderId}`, {
            method: "PUT",
          });
        }
      }
      fetchOrders();
    }
  };

  // Clear all orders that are in a final state (CANCELLED or COMPLETED).
  const handleClearAllOrders = async () => {
    const confirmClearAll = window.confirm("Are you sure you want to clear all orders?");
    if (confirmClearAll) {
      for (const order of orders) {
        if (order.status === "CANCELLED" || order.status === "COMPLETED") {
          await fetch(`http://localhost:8080/api/orders/${order.orderId}`, { method: "DELETE" });
        }
      }
      fetchOrders();
    }
  };

  const handleDeleteOrderItem = async (orderId, orderItemId) => {
    const items = orderItems[orderId] || [];
    if (items.length === 1) {
      const confirmDeletion = window.confirm(
        "Deleting the last item will remove the order from the system. Do you wish to proceed?"
      );
      if (confirmDeletion) {
        handleClearOrder(orderId);
      }
    } else {
      try {
        const response = await fetch(`http://localhost:8080/api/orders/${orderId}/items/${orderItemId}`, {
          method: "DELETE",
        });
        if (response.ok) {
          setOrderItems((prev) => {
            const updated = { ...prev };
            delete updated[orderId];
            return updated;
          });
          fetchOrderItems(orderId);
        } else {
          console.error("Failed to delete order item", response);
        }
      } catch (error) {
        console.error("Error deleting order item:", error);
      }
    }
  };

  const clearRequest = async (id) => {
    try {
      await fetch(`http://localhost:8080/api/waiter-requests/clear/${id}`, {
        method: "PUT",
      });
      fetchActiveRequests();
    } catch (error) {
      console.error("Error clearing request:", error);
    }
  };

  const getRelativeTime = (dateTimeStr) => {
    if (!dateTimeStr) return "N/A";
    const now = new Date();
    const then = new Date(dateTimeStr);
    const diff = now - then;
    const diffSeconds = Math.floor(diff / 1000);
    if (diffSeconds < 60) return `${diffSeconds} second${diffSeconds !== 1 ? "s" : ""} ago`;
    const diffMinutes = Math.floor(diff / (1000 * 60));
    if (diffMinutes < 60) return `${diffMinutes} minute${diffMinutes !== 1 ? "s" : ""} ago`;
    const diffHours = Math.floor(diff / (1000 * 60 * 60));
    if (diffHours < 24) return `${diffHours} hour${diffHours !== 1 ? "s" : ""} ago`;
    const diffDays = Math.floor(diff / (1000 * 60 * 60 * 24));
    return `${diffDays} day${diffDays !== 1 ? "s" : ""} ago`;
  };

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
    <div>
      <h1>Waiter Dashboard</h1>

      <div style={{ marginBottom: "20px" }}>
        {/* New Cancel All Orders and Clear All Orders Buttons */}
        <button
          onClick={handleCancelAllOrders}
          style={{
            backgroundColor: "red",
            color: "white",
            padding: "8px 16px",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            marginRight: "10px",
          }}
        >
          Cancel All Orders
        </button>
        <button
          onClick={handleClearAllOrders}
          style={{
            backgroundColor: "green",
            color: "white",
            padding: "8px 16px",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Clear All Orders
        </button>
      </div>

      <h2>Orders</h2>
      {orders.length > 0 ? (
        orders.map((order) => {
          const orderTime = orderTimes[order.orderId];
          const isExpanded = expandedOrder === order.orderId;

          // If the order status is CANCELLED or COMPLETED, show "Clear Order" button;
          // Otherwise, show "Cancel Order" button.
          const cancelOrClearButton =
            order.status === "CANCELLED" || order.status === "COMPLETED" ? (
              <button
                onClick={() => handleClearOrder(order.orderId)}
                style={{
                  backgroundColor: "green",
                  color: "white",
                  padding: "8px 16px",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                  marginLeft: "10px",
                }}
              >
                Clear Order
              </button>
            ) : (
              <button
                onClick={() => handleCancelOrder(order.orderId)}
                style={{
                  backgroundColor: "red",
                  color: "white",
                  padding: "8px 16px",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                  marginLeft: "10px",
                }}
              >
                Cancel Order
              </button>
            );

          let actionButton = null;
          if (order.status === "IN_PROGRESS") {
            actionButton = (
              <button
                onClick={() => handleCompleteOrder(order.orderId)}
                style={{ padding: "8px 16px", cursor: "pointer" }}
              >
                Mark as Delivered
              </button>
            );
          } else if (order.status === "PENDING" || order.status === "CONFIRMED") {
            const label =
              order.status === "CONFIRMED" && !order.waiterConfirmed
                ? "Confirm Order (Confirmed by kitchen staff)"
                : "Confirm Order";
            actionButton = (
              <button
                onClick={() => handleWaiterConfirm(order.orderId)}
                disabled={order.waiterConfirmed}
                style={
                  order.waiterConfirmed
                    ? {
                        backgroundColor: "grey",
                        cursor: "not-allowed",
                        padding: "8px 16px",
                        border: "none",
                        borderRadius: "5px",
                        marginRight: "10px",
                      }
                    : { padding: "8px 16px", cursor: "pointer", marginRight: "10px" }
                }
              >
                {order.waiterConfirmed ? "Order Confirmed" : label}
              </button>
            );
          }

          return (
            <div key={order.orderId} style={{ marginBottom: "1rem", border: "1px solid #ccc", padding: "1rem" }}>
              <p>
                <strong>Order #{order.orderId}</strong> - Status: {order.status}
                {order.orderReady && (
                  <span style={{ color: "green", marginLeft: "10px", fontWeight: "bold" }}>
                    (Ready)
                  </span>
                )}
              </p>
              <div>
                {actionButton}
                {cancelOrClearButton}
              </div>
              <div style={{ marginTop: "0.5rem", fontSize: "0.9rem", color: "#555" }}>
                <p>
                  <em>Order Placed:</em> {orderTime ? getRelativeTime(orderTime.orderPlacedTime) : "Loading..."}
                </p>
                <p>
                  <em>Last Update:</em>{" "}
                  {orderTime
                    ? `${getLastUpdateInfo(orderTime).description} - ${getRelativeTime(getLastUpdateInfo(orderTime).time)}`
                    : "Loading..."}
                </p>
              </div>
              <button onClick={() => fetchOrderItems(order.orderId)} style={{ marginTop: "10px" }}>
                {isExpanded ? "Hide Items" : "View Items"}
              </button>
              {isExpanded && (
                <ul style={{ marginTop: "10px", paddingLeft: "20px" }}>
                  {orderItems[order.orderId]?.length > 0 ? (
                    orderItems[order.orderId].map((item, index) => (
                      <li key={index} style={{ display: "flex", alignItems: "center" }}>
                        <span style={{ marginRight: "10px" }}>
                          {item.quantity}x {item.menuItem?.name || "Unknown item"}
                        </span>
                        {order.status !== "COMPLETED" && order.status !== "CANCELLED" && (
                          <button
                            onClick={() => handleDeleteOrderItem(order.orderId, item.id)}
                            style={{
                              backgroundColor: "red",
                              color: "white",
                              padding: "4px 8px",
                              border: "none",
                              borderRadius: "3px",
                              cursor: "pointer",
                            }}
                          >
                            Delete
                          </button>
                        )}
                      </li>
                    ))
                  ) : (
                    <li>No items in order</li>
                  )}
                </ul>
              )}
            </div>
          );
        })
      ) : (
        <p>No orders available.</p>
      )}

      <h2>Active Waiter Requests</h2>
      {activeRequests.length > 0 ? (
        <ul>
          {activeRequests.map((request) => (
            <li key={request.id}>
              {request.name} (User ID: {request.id}) needs a waiter!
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
