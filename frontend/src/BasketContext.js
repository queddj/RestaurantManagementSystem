import React, { createContext, useState, useEffect } from "react";

export const BasketContext = createContext();

export const BasketProvider = ({ children }) => {
  const [basket, setBasket] = useState([]);
  const userId = 1; // Replace this with actual user logic

/*  useEffect(() => {
    fetch(`http://localhost:8080/api/basket/${userId}`)
      .then(response => response.json())
      .then(data => {
        if (data && Array.isArray(data.basketItems)) {
          setBasket(data.basketItems);
        } else {
          setBasket([]);
        }
      })
      .catch(error => console.error("Error fetching basket:", error));
  }, []);*/

  // Store items in local state instead of immediately saving to database
  const addToBasket = (menuItem) => {
    setBasket(prevBasket => {
      const existingItem = prevBasket.find(item => item.id === menuItem.id);
      // Convert the price to a number by stripping non-numeric characters
	  const rawPrice = menuItem.price 
	    ? parseFloat(menuItem.price.toString().replace(/[^0-9.]/g, ""))
	    : 0; // Default to 0 if price is missing
      
      if (existingItem) {
        return prevBasket.map(item =>
          item.id === menuItem.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      // Spread menuItem but override price with the raw numeric value
      return [...prevBasket, { ...menuItem, quantity: 1, price: rawPrice }];
    });
  };

  const removeFromBasket = (menuItemId) => {
    setBasket(prevBasket => prevBasket.filter(item => item.id !== menuItemId));
  };

  const clearBasket = () => {
    setBasket([]);
  };

  // Send basket to the backend only when the user confirms the order
  const confirmOrder = () => {
	console.log("Confirm order function triggered");
	  if (basket.length === 0) {
	    console.warn("Basket is empty; nothing to confirm.");
	    return;
	  }
	if (basket.length === 0) {
	    console.warn("Basket is empty; nothing to confirm.");
	    return;
	}
    // Create a payload with userId and the basket items
    const payload = {
      userId: 1, // Replace with actual user logic
      basketItems: basket.map(item => ({
        id: item.id,
        quantity: item.quantity
      }))
    };
	
	console.log("Confirm Order Payload:", payload);

    fetch("http://localhost:8080/api/basket/confirm", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
      .then(response => response.json())
      .then(data => {
        console.log("Order confirmed:", data);
        setBasket([]); // Clear local basket after confirmation
      })
      .catch(error => console.error("Error confirming order:", error));
  };

	return (
	  <BasketContext.Provider
	    value={{
	      basket,
	      addToBasket,
	      removeFromBasket,
	      clearBasket,
	      confirmOrder,
	    }}
	  >
	    {children}
	  </BasketContext.Provider>
	);
};