import React, { useState, useEffect } from "react";

/**
 * CustomerDashboard component handles the customer view of the dashboard. It manages state for customer interactions such as calling the waiter, tracking orders, and processing payments.
 *
 * @component
 */
const CustomerDashboard = () => {
  // State management for customer interactions and payment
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
  const [userOrders, setUserOrders] = useState([]);

  // Initialize user data from local storage
  useEffect(() => {
    setUserId(localStorage.getItem("userId"));
    setOrderId(localStorage.getItem("orderId"));
  }, []);

  /**
   * Requests waiter assistance.
   *
   * Sends a request to the server to notify the waiter for assistance and displays an alert based on the response.
   *
   * @async
   * @function
   */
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

  /**
   * Tracks the customer's order status and updates the display accordingly.
   *
   * Retrieves orders from the server and sets the current order status.
   *
   * @async
   * @function
   */
  const trackOrder = async () => {
    const userId = localStorage.getItem("userId");
    if (!userId) {
      alert("No user found. Please log in.");
      return;
    }

    try {
      const response = await fetch(`http://localhost:8080/api/orders/all`);
      if (!response.ok) throw new Error("Failed to fetch orders.");

      const allOrders = await response.json();
      const userOrders = allOrders.filter(
        (order) => order.user && String(order.user.id) === String(userId)
      );

      setUserOrders(userOrders);

      let currentOrderId = orderId; // Use local variable to track order ID

      // Set currentOrderId to the first order if not set
      if (!currentOrderId && userOrders.length > 0) {
        currentOrderId = userOrders[0].orderId;
        setOrderId(currentOrderId); // Update state for future use
        localStorage.setItem("orderId", currentOrderId);
      }

      const selectedOrder = userOrders.find(
        (order) => String(order.orderId) === String(currentOrderId)
      );

      if (selectedOrder) {
        setOrderStatus(
          `Order ${selectedOrder.orderId} is currently ${selectedOrder.status}.`
        );
      } else {
        // If no selected order, check if there are user orders
        if (userOrders.length > 0) {
          // Use the first order's ID if available
          const firstOrderId = userOrders[0].orderId;
          setOrderId(firstOrderId);
          localStorage.setItem("orderId", firstOrderId);
          setOrderStatus(
            `Order ${firstOrderId} is currently ${userOrders[0].status}.`
          );
        } else {
          alert("No orders found for this user.");
        }
      }
    } catch (error) {
      console.error("Error tracking order:", error);
      alert("Error fetching order status.");
    }
  };

  /**
   * Handles the payment submission and simulates the payment process.
   *
   * Simulates processing the payment and shows a success message after a delay.
   *
   * @async
   * @function
   * @param {Object} e - The event object.
   */
  const handlePaymentSubmit = async (e) => {
    e.preventDefault();
    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      setPaymentSuccess(true);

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

  /**
   * Handles changes to the payment card details form fields.
   *
   * Updates the state for card details when the user types into the form fields.
   *
   * @function
   * @param {Object} e - The event object.
   * @param {string} e.target.name - The name of the input field.
   * @param {string} e.target.value - The new value for the input field.
   */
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

      {/* Main interaction panel */}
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

      {/* Payment modal overlay */}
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
