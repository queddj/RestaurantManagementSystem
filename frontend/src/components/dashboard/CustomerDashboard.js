import React, { useState, useEffect } from "react";

const CustomerDashboard = () => {
  const [callingWaiter, setCallingWaiter] = useState(false);
  const [userId, setUserId] = useState(null);
  const [orderId, setOrderId] = useState(null);
  const [orderStatus, setOrderStatus] = useState("");

  useEffect(() => {
    setUserId(localStorage.getItem("userId")); // Retrieve userId
    setOrderId(localStorage.getItem("orderId")); // Retrieve orderId
  }, []);

  const callWaiter = async () => {
    if (!userId) {
      alert("User ID not found. Please log in again.");
      return;
    }

    try {
      setCallingWaiter(true);
      const response = await fetch(
        `http://localhost:8080/api/waiter-requests/call?userId=${userId}&username=Guest`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
        }
      );

      if (response.ok) {
        alert("Waiter has been notified!");
      } else {
        alert("Failed to notify waiter.");
      }
    } catch (error) {
      console.error("Error calling waiter:", error);
      alert("Error occurred while calling waiter.");
    } finally {
      setCallingWaiter(false);
    }
  };

  const trackOrder = async () => {
    if (!orderId) {
      alert("No order found. Please place an order first.");
      return;
    }

    try {
      const response = await fetch(`http://localhost:8080/api/orders/track/${orderId}`);
      if (!response.ok) throw new Error("Failed to fetch order status.");

      const data = await response.json();
      if (data.length === 0) {
        alert("No orders found for this user.");
        return;
      }

      const order = data[0];
      setOrderStatus(`Order ${order.orderId} is currently ${order.status}.`);
    } catch (error) {
      console.error("Error tracking order:", error);
      alert("Error fetching order status.");
    }
  };

  return (
    <div className="dashboard-main">
      {/* Navbar */}
      <nav style={{ backgroundColor: " #1f2029", padding: "15px", color: "white", textAlign: "center" }}>
      <h1 className="dashboard-title">Customer Dashboard</h1>
      
      </nav>

      <div className="dashboard-container">
        
        
        <p>User ID: {userId || "Loading..."}</p>
        <button onClick={callWaiter} disabled={callingWaiter}>
          {callingWaiter ? "Calling Waiter..." : "Call Waiter"}
        </button>
        <button onClick={() => alert("Pay Bill feature coming soon!")}>Pay Bill</button>
        
        {orderStatus && <p><strong>Order Status:</strong> {orderStatus}</p>}
        <button onClick={trackOrder}>Track My Order</button>
      </div>

      {/* Embedded CSS */}
      <style>{`
        @import url('https://fonts.googleapis.com/css?family=Poppins:400,500,600,700,800,900');
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Poppins', sans-serif; background-color: #1f2029; color: #c4c3ca; }

        .dashboard-main {
          display: flex;
          flex-direction: column;
          align-items: center;
          height: 100vh;
          justify-content: flex-start;
          padding-top: 20px;
        }

        .dashboard-container {
          
          padding: 40px;
          border-radius: 6px;
          
          text-align: center;
          width: 350px;
          margin-top: 30px;
        }

        .dashboard-title {
          font-size: 36px;
          font-weight: 700;
          color:rgb(224, 221, 213);
          margin-bottom: 20px;
        }

        button {
          width: 100%;
          padding: 10px;
          border-radius: 4px;
          background-color: #ffeba7;
          color: #102770;
          font-size: 16px;
          cursor: pointer;
          border: none;
          margin-top: 15px;
        }

        button:hover {
          background-color: #102770;
          color: #ffeba7;
        }
      `}</style>
    </div>
  );
};

export default CustomerDashboard;
