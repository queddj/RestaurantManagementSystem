import React, { useState, useEffect } from "react";

const CustomerDashboard = () => {
  const [callingWaiter, setCallingWaiter] = useState(false);
  const [userId, setUserId] = useState(null);
  const [orderId, setOrderId] = useState(null);
  const [orderStatus, setOrderStatus] = useState("");
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [cardDetails, setCardDetails] = useState({
    number: "",
    expiry: "",
    cvc: "",
    name: "",
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [waiters, setWaiters] = useState([]);
  const [selectedWaiter, setSelectedWaiter] = useState("");

  useEffect(() => {
    const fetchWaiters = async () => {
      try {
        const response = await fetch("http://localhost:8080/api/auth/all");
        if (!response.ok) throw new Error("Failed to fetch waiters");

        const data = await response.json();
        const waiterList = data.filter((user) => user.role === "WAITER");
        setWaiters(waiterList);
      } catch (error) {
        console.error("Error fetching waiters", error);
      }
    };

    fetchWaiters();
    setUserId(localStorage.getItem("userId")); // Retrieve userId
    setOrderId(localStorage.getItem("orderId")); // Retrieve orderId

    fetch("http://localhost:8080/api/auth/all");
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
      const response = await fetch(
        `http://localhost:8080/api/orders/track/${orderId}`
      );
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

  const handlePaymentSubmit = async (e) => {
    e.preventDefault();

    if (!selectedWaiter) {
      alert("Please select the waiter who served you.");
      return;
    }

    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      setPaymentSuccess(true);

      console.log("Payment processed for waiter ID:", selectedWaiter);

      setTimeout(() => {
        setShowPaymentModal(false);
        setPaymentSuccess(false);
        setCardDetails({
          number: "",
          expiry: "",
          cvc: "",
          name: "",
        });
      }, 2000);
    }, 3000);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCardDetails((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="dashboard-main">
      {/* Navbar */}
      <nav
        style={{
          backgroundColor: " #1f2029",
          padding: "15px",
          color: "white",
          textAlign: "center",
        }}
      >
        <h1 className="dashboard-title">Customer Dashboard</h1>
      </nav>

      <div className="dashboard-container">
        <p>User ID: {userId || "Loading..."}</p>
        <button onClick={callWaiter} disabled={callingWaiter}>
          {callingWaiter ? "Calling Waiter..." : "Call Waiter"}
        </button>
        <button onClick={() => setShowPaymentModal(true)}>Pay Bill</button>

        {orderStatus && (
          <p>
            <strong>Order Status:</strong> {orderStatus}
          </p>
        )}
        <button onClick={trackOrder}>Track My Order</button>
      </div>
      {showPaymentModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0,0,0,0.7)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1000,
          }}
        >
          <div
            style={{
              backgroundColor: "#2a2b38",
              padding: "30px",
              borderRadius: "10px",
              width: "350px",
              color: "#c4c3ca",
            }}
          >
            <h2 style={{ marginBottom: "20px", textAlign: "center" }}>
              Payment Details
            </h2>

            {isProcessing ? (
              <div style={{ textAlign: "center" }}>
                <p>Authorizing payment...</p>
              </div>
            ) : paymentSuccess ? (
              <div style={{ textAlign: "center", color: "#4BB543" }}>
                <p>Payment accepted!</p>
              </div>
            ) : (
              <form onSubmit={handlePaymentSubmit}>
                <div style={{ marginBottom: "15px" }}>
                  <label>Card Number</label>
                  <input
                    type="text"
                    name="number"
                    value={cardDetails.number}
                    onChange={handleInputChange}
                    placeholder="1234 5678 9012 3456"
                    style={{
                      width: "100%",
                      padding: "10px",
                      borderRadius: "4px",
                      border: "none",
                      marginTop: "5px",
                    }}
                    required
                  />
                </div>

                <div style={{ marginBottom: "15px" }}>
                  <label>Expiry Date</label>
                  <input
                    type="text"
                    name="expiry"
                    value={cardDetails.expiry}
                    onChange={handleInputChange}
                    placeholder="MM/YY"
                    style={{
                      width: "100%",
                      padding: "10px",
                      borderRadius: "4px",
                      border: "none",
                      marginTop: "5px",
                    }}
                    required
                  />
                </div>

                <div style={{ marginBottom: "15px" }}>
                  <label>CVC</label>
                  <input
                    type="text"
                    name="cvc"
                    value={cardDetails.cvc}
                    onChange={handleInputChange}
                    placeholder="123"
                    style={{
                      width: "100%",
                      padding: "10px",
                      borderRadius: "4px",
                      border: "none",
                      marginTop: "5px",
                    }}
                    required
                  />
                </div>

                <div style={{ marginBottom: "15px" }}>
                  <label>Name on Card</label>
                  <input
                    type="text"
                    name="name"
                    value={cardDetails.name}
                    onChange={handleInputChange}
                    placeholder="John Smith"
                    style={{
                      width: "100%",
                      padding: "10px",
                      borderRadius: "4px",
                      border: "none",
                      marginTop: "5px",
                    }}
                    required
                  />
                </div>

                <div style={{ marginBottom: "15px" }}>
                  <label>Waiter Who Served You</label>
                  <select
                    value={selectedWaiter}
                    onChange={(e) => setSelectedWaiter(e.target.value)}
                    style={{
                      width: "100%",
                      padding: "10px",
                      borderRadius: "4px",
                      border: "none",
                      marginTop: "5px",
                    }}
                    required
                  >
                    <option value="" disabled hidden>
                      Select a Waiter
                    </option>

                    {waiters.map((waiter) => (
                      <option key={waiter.id} value={waiter.id}>
                        {waiter.username}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  style={{
                    backgroundColor: "#ffeba7",
                    color: "#102770",
                    width: "100%",
                    padding: "12px",
                    borderRadius: "4px",
                    border: "none",
                    cursor: "pointer",
                    fontSize: "16px",
                    marginTop: "10px",
                  }}
                >
                  Pay Now
                </button>

                <button
                  type="button"
                  onClick={() => setShowPaymentModal(false)}
                  style={{
                    backgroundColor: "transparent",
                    color: "#ffeba7",
                    width: "100%",
                    padding: "12px",
                    borderRadius: "4px",
                    border: "1px solid #ffeba7",
                    cursor: "pointer",
                    fontSize: "16px",
                    marginTop: "10px",
                  }}
                >
                  Cancel
                </button>
              </form>
            )}
          </div>
        </div>
      )}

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
