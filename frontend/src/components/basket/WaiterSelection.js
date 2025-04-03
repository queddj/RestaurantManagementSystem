import React, { useEffect, useState, useContext } from "react";
import { BasketContext } from "./BasketContext";

const WaiterSelection = () => {
  // Access basket context for waiter selection
  const { setSelectedWaiter, selectedWaiter } = useContext(BasketContext);
  const [waiters, setWaiters] = useState([]);

  // Fetch waiter list on component mount
  useEffect(() => {
    const fetchWaiters = async () => {
      try {
        const response = await fetch("http://localhost:8080/api/auth/all");
        const data = await response.json();
        // Filter users with waiter role
        const waiterList = data.filter((user) => user.role.includes("WAITER"));
        setWaiters(waiterList);
      } catch (error) {
        console.error("Error fetching waiters:", error);
      }
    };

    fetchWaiters();
  }, []);

  return (
    <div>
      <h2>Select Your Waiter</h2>
      <select
        // Update selected waiter in context
        onChange={(e) =>
          setSelectedWaiter(
            waiters.find((w) => w.id === Number(e.target.value))
          )
        }
        value={selectedWaiter ? selectedWaiter.id : ""}
      >
        <option value="" disabled hidden>
          Select Waiter
        </option>
        {waiters.map((waiter) => (
          <option key={waiter.id} value={waiter.id}>
            {waiter.username}
          </option>
        ))}
      </select>
    </div>
  );
};

export default WaiterSelection;