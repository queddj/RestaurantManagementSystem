import React, { createContext, useState, useEffect } from "react";

export const BasketContext = createContext();

export const BasketProvider = ({ children }) => {
  const [basket, setBasket] = useState([]);
  const userId = 1; // Replace this with actual user logic

  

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
    const userId = 1; // Replace this with actual user ID from authentication
  
    console.log("Sending request to add item:", {
      userId,
      menuItemId: menuItem.id,
      quantity: 1,
    });
  
    fetch("http://localhost:8080/api/basket/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId,  // ✅ Make sure this is properly defined
        menuItemId: menuItem.id,
        quantity: 1,
      }),
    })
      .then(response => response.json())
      .then(data => {
        console.log("Response from server:", data);
        if (data.basketItems) {
          setBasket(data.basketItems);
        } else {
          console.error("Unexpected response format:", data);
        }
      })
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

  if (!basket || !Array.isArray(basket)) {
    return <p>Loading basket...</p>; // ✅ Prevent crash if basket is null
  }

  return (
    <BasketContext.Provider value={{ basket, addToBasket, removeFromBasket, clearBasket }}>
      {children}
    </BasketContext.Provider>
  );
};
