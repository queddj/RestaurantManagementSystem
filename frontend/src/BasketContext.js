import React, { createContext, useState, useEffect } from "react";

export const BasketContext = createContext();

export const BasketProvider = ({ children }) => {
  const [basket, setBasket] = useState([]);
  const userId = 1; // Replace this with actual user logic

  if (!basket || !Array.isArray(basket)) {
    return <p>Loading basket...</p>; // ✅ Prevent crash if basket is null
  }

  useEffect(() => {
    fetch(`http://localhost:8080/api/basket/${userId}`)
      .then(response => response.json())
      .then(data => {
        if (data && data.basketItems && Array.isArray(data.basketItems)) {
          setBasket(data.basketItems);
        }
      })
      .catch(error => console.error("Error fetching basket:", error));
  }, []);

  // ✅ Add item to basket
  const addToBasket = (menuItem) => {
    fetch("http://localhost:8080/api/basket/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId, menuItemId: menuItem.id, quantity: 1 }),

  })
  .then(response => response.text())  // Read response as text first
  .then(text => {
      console.log("Raw Response:", text);
      try {
          return JSON.parse(text); // ✅ Attempt to parse JSON
      } catch (e) {
          throw new Error("Invalid JSON response: " + text);
      }
  })
  .then(data => setBasket(data.basketItems))
  .catch(error => console.error("Error adding to basket:", error));
  
  };

  // ✅ Remove individual item from basket
  const removeFromBasket = (basketItemId) => {
    fetch(`http://localhost:8080/api/basket/remove/${basketItemId}`, {
      method: "DELETE",
    })
      .then(() => {
        setBasket(prevBasket => prevBasket.filter(item => item.id !== basketItemId));
      })
      .catch(error => console.error("Error removing item from basket:", error));
  };

  // ✅ Clear the entire basket
  const clearBasket = () => {
    fetch(`http://localhost:8080/api/basket/clear/${userId}`, {
      method: "DELETE",
    })
      .then(() => setBasket([]))
      .catch(error => console.error("Error clearing basket:", error));
  };

  return (
    <BasketContext.Provider value={{ basket, addToBasket, removeFromBasket, clearBasket }}>
      {children}
    </BasketContext.Provider>
  );
};
