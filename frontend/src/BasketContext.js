import React, { createContext, useState, useContext } from "react";

export const BasketContext = createContext();

export const BasketProvider = ({ children }) => {
  const [basket, setBasket] = useState([]);

  // Add item to basket (no backend interaction)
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

  // Confirm order (create order + add items + confirm)
  const confirmOrder = async () => {
    try {
      // Create order
      const orderResponse = await fetch("http://localhost:8080/api/orders", {
        method: "POST",
      });
      if (!orderResponse.ok) throw new Error("Failed to create order");

      // Since the backend returns a raw order ID (a number)
      const orderId = await orderResponse.json();
      console.log("New Order ID:", orderId);
      if (!orderId) {
        throw new Error("Invalid order ID received");
      }

      // Prepare a list of order items from the basket
      const orderItems = basket.map((item) => ({
        menuId: item.id,
        quantity: item.quantity,
      }));

      // Add all basket items to the order in a single request
      const itemsResponse = await fetch(`http://localhost:8080/api/orders/${orderId}/items`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderItems),
      });

      if (!itemsResponse.ok) {
        console.error("Failed to add items to order:", await itemsResponse.json());
        throw new Error("Failed to add item to order");
      }

      // Confirm the order
      const confirmResponse = await fetch(
        `http://localhost:8080/api/orders/confirm/${orderId}`,
        { method: "PUT" }
      );
      if (!confirmResponse.ok) {
        console.error("Order confirmation failed:", await confirmResponse.json());
        throw new Error("Confirmation failed");
      }

      // Clear basket after successful order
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
        removeFromBasket: (id) => setBasket(prev => prev.filter(i => i.id !== id)),
        clearBasket: () => setBasket([]),
        confirmOrder,
      }}
    >
      {children}
    </BasketContext.Provider>
  );
};