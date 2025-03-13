import React, { createContext, useState } from "react";

export const BasketContext = createContext();

export const BasketProvider = ({ children }) => {
  const [basket, setBasket] = useState([]);

  // Add item to basket (no backend interaction yet)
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

  // Remove item from basket (frontend + backend)
  const removeFromBasket = async (id) => {
    try {
      // Backend call to remove item
      const response = await fetch(`http://localhost:8080/api/basket/remove/${id}`, {
        method: "DELETE"
      });

      if (!response.ok) {
        console.error("Failed to remove item from backend");
        return;
      }

      // Update local basket state
      setBasket((prevBasket) => prevBasket.filter((item) => item.id !== id));

    } catch (error) {
      console.error("Error removing item:", error);
    }
  };

  // Confirm order (create order + add items + confirm)
  const confirmOrder = async () => {
    try {
      // Create order
      const orderResponse = await fetch("http://localhost:8080/api/orders", {
        method: "POST",
      });

      if (!orderResponse.ok) throw new Error("Failed to create order");

      const orderId = await orderResponse.json();
      console.log("New Order ID:", orderId);

      if (!orderId || isNaN(orderId)) {
        throw new Error("Invalid order ID received");
      }

      // Ensure order items have correct structure
      const orderItems = basket.map((item) => ({
        menuId: Number(item.id),
        quantity: Number(item.quantity) || 1,
      }));

      console.log("Order Items Payload:", orderItems);

      // Add items to the order
      const itemsResponse = await fetch(`http://localhost:8080/api/orders/${orderId}/items`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderItems),
      });

      if (!itemsResponse.ok) {
        console.error("Failed to add items to order:", await itemsResponse.json());
        throw new Error("Failed to add items to order");
      }

      // Clear basket on success
      setBasket([]);
      return true;

    } catch (error) {
      console.error("Confirmation error:", error);
      return false;
    }
  };

  return (
    <BasketContext.Provider
      value={{
        basket,
        addToBasket,
        removeFromBasket,
        clearBasket: () => setBasket([]),
        confirmOrder,
      }}
    >
      {children}
    </BasketContext.Provider>
  );
};
