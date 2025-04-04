import React, { useEffect, useState, useContext } from "react";
import { BasketContext } from "./BasketContext";

/**
 * @component
 * @description This component allows customers to select a waiter for their order.
 * It fetches the list of users with the "WAITER" role from the backend,
 * displays them in a dropdown list, and updates the selected waiter in the context.
 *
 * @returns {React.Element} The rendered WaiterSelection component, containing a dropdown of waiters.
 */
const WaiterSelection = () => {
  // Access basket context for waiter selection
  const { setSelectedWaiter, selectedWaiter } = useContext(BasketContext);
  const [waiters, setWaiters] = useState([]);

  /**
   * @function
   * @description Fetches a list of users from the backend and filters for those with the "WAITER" role.
   * The list is then used to populate the dropdown for waiter selection.
   * This function is called on component mount using the `useEffect` hook.
   */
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
        {/* Option to select a waiter */}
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
