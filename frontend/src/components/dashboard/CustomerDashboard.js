import React, { useState } from "react";

const CustomerDashboard = () => {
  const [callingWaiter, setCallingWaiter] = useState(false);

  const callWaiter = async () => {
    try {
      setCallingWaiter(true);
      const response = await fetch(
        `http://localhost:8080/api/waiter-requests/call?userId=3&username=Andrew`, // 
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
  

  return (
    <div>
      <h1>Customer Dashboard</h1>
      <button onClick={callWaiter} disabled={callingWaiter}>
        {callingWaiter ? "Calling Waiter..." : "Call Waiter"}
      </button>
    </div>
  );
};

export default CustomerDashboard;