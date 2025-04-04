import React, { createContext, useState, useEffect } from "react";

export const BasketContext = createContext();

/**
 * BasketProvider component provides the context for managing the basket state.
 * It includes functionality for adding/removing items from the basket, confirming an order,
 * and storing basket data in localStorage. It also allows selecting a waiter.
 * @component
 */
export const BasketProvider = ({ children }) => {
  const [basket, setBasket] = useState([]);
  const [selectedWaiter, setSelectedWaiter] = useState(null);

  // Load basket from localStorage when the app mounts
  useEffect(() => {
    const storedBasket = localStorage.getItem("basket");
    if (storedBasket) {
      setBasket(JSON.parse(storedBasket));
    }
  }, []);

  // Save basket to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("basket", JSON.stringify(basket));
  }, [basket]);

  /**
   * Adds an item to the basket. If the item already exists, it increases the quantity.
   * The price is sanitized before being added.
   *
   * @param {Object} menuItem - The menu item to add to the basket.
   * @param {number} menuItem.id - The ID of the menu item.
   * @param {string} menuItem.price - The price of the menu item.
   * @param {string} menuItem.name - The name of the menu item.
   * @param {number} menuItem.quantity - The quantity of the item to add.
   */
  const addToBasket = (menuItem) => {
    setBasket((prevBasket) => {
      const existingItem = prevBasket.find((item) => item.id === menuItem.id);
      const rawPrice = menuItem.price
        ? parseFloat(menuItem.price.toString().replace(/[^0-9.]/g, ""))
        : 0;

      if (existingItem) {
        return prevBasket.map((item) =>
          item.id === menuItem.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevBasket, { ...menuItem, quantity: 1, price: rawPrice }];
    });
  };

  /**
   * Removes an item from the basket by ID. It also updates the backend by making a DELETE request.
   *
   * @param {number} id - The ID of the item to remove.
   * @returns {Promise<void>}
   */
  const removeFromBasket = async (id) => {
    try {
      const response = await fetch(
        `http://localhost:8080/api/basket/remove/${id}`,
        {
          method: "DELETE",
        }
      );
      if (!response.ok) {
        console.error("Failed to remove item from backend");
        return;
      }
      setBasket((prevBasket) => prevBasket.filter((item) => item.id !== id));
    } catch (error) {
      console.error("Error removing item:", error);
    }
  };

  /**
   * Confirms the order by sending the order to the server. It includes sending the selected waiter
   * and basket items to create the order, followed by adding the items to the order.
   * It clears the basket and localStorage if the order is successfully confirmed.
   *
   * @async
   * @function
   * @returns {Promise<boolean>} - Returns true if the order is confirmed successfully,
   * otherwise returns false.
   */
  const confirmOrder = async () => {
    try {
      // Retrieve userId from localStorage (assuming it's stored when the user logs in)
      const userId = localStorage.getItem("userId");
      if (!userId) {
        throw new Error("User ID not found. Please log in again.");
      }

      if (!selectedWaiter) {
        throw new Error("Please select a waiter before submitting the order");
      }

      console.log("Order payload:", userId, selectedWaiter.id);

      // Send userId in the request payload to create the order
      const orderResponse = await fetch("http://localhost:8080/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: Number(userId),
          waiterId: selectedWaiter.id,
        }),
      });

      if (!orderResponse.ok) throw new Error("Failed to create order");

      const orderId = await orderResponse.json();
      console.log("New Order ID:", orderId);

      if (!orderId || isNaN(orderId)) {
        throw new Error("Invalid order ID received");
      }

      const orderItems = basket.map((item) => ({
        menuId: Number(item.id),
        quantity: Number(item.quantity) || 1,
      }));

      console.log("Order Items Payload:", orderItems);

      const itemsResponse = await fetch(
        `http://localhost:8080/api/orders/${orderId}/items`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(orderItems),
        }
      );

      if (!itemsResponse.ok) {
        console.error(
          "Failed to add items to order:",
          await itemsResponse.json()
        );
        throw new Error("Failed to add items to order");
      }

      // Clear basket on success (local state + localStorage)
      setBasket([]);
      localStorage.removeItem("basket");

      return true;
    } catch (error) {
      console.error("Confirmation error:", error);
      return false;
    }
  };

  /**
   * Clears the basket both locally and in localStorage.
   *
   * @function
   */
  const clearBasket = () => {
    setBasket([]);
    localStorage.removeItem("basket");
  };

  return (
    <BasketContext.Provider
      value={{
        basket,
        addToBasket,
        removeFromBasket,
        clearBasket,
        confirmOrder,
        selectedWaiter,
        setSelectedWaiter,
      }}
    >
      {children}
    </BasketContext.Provider>
  );
};
