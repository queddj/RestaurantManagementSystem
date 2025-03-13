import React, { useState, useEffect } from "react";

const CustomerDashboard = () => {
  const [callingWaiter, setCallingWaiter] = useState(false);
  const [userId, setUserId] = useState(null);

  useEffect(() => {
    setUserId(localStorage.getItem("userId")); // Retrieve userId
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

  const handlePayBillClick = () => {
    alert("Pay Bill button clicked! (Currently doesn't perform any action.)");
  };

  return (
    <div>
      <h1>Customer Dashboard</h1>
      <p>User ID: {userId || "Loading..."}</p>
      <button onClick={callWaiter} disabled={callingWaiter}>
        {callingWaiter ? "Calling Waiter..." : "Call Waiter"}
      </button>
      
      {/* Pay Bill Button */}
      <button onClick={handlePayBillClick}>
        Pay Bill
      </button>
    </div>
  );
};

export default CustomerDashboard;
