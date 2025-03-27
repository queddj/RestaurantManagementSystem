import React, { useEffect, useState, useContext } from "react";
import { BasketContext } from "./BasketContext";

const WaiterSelection = () => {
  const { setSelectedWaiter, selectedWaiter } = useContext(BasketContext);
  const [waiters, setWaiters] = useState([]);

  useEffect(() => {
    const fetchWaiters = async () => {
      try {
        const response = await fetch("http://localhost:8080/api/auth/all");
        const data = await response.json();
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
