import React, { createContext, useState, useEffect } from "react";

export const BasketContext = createContext();

export const BasketProvider = ({ children }) => {
  const [basket, setBasket] = useState([]);
  const userId = 1; // Replace this with actual user logic

  

  useEffect(() => {
    fetch(`http://localhost:8080/api/basket/${userId}`)
      .then(response => response.json())
  .then(data => {
    console.log("Fetched basket:", data);
    if (data && Array.isArray(data.basketItems)) {
      setBasket(data.basketItems);
    } else {
      setBasket([]); // 🔥 Ensure an empty array instead of `null`
    }
  })
  .catch(error => console.error("Error fetching basket:", error));
  }, []);

  // ✅ Add item to basket
  const addToBasket = (menuItem) => {
    const userId = 1; // Replace with actual user logic

    const payload = {
      userId,
      menuItemId: menuItem.id,
      quantity: 1,
    };

    // 🔍 Debugging: Log the entire menuItem object
    console.log("payload being sent:", payload);

    fetch("http://localhost:8080/api/basket/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
    })
    .then(response => {
      console.log("response status:", response.status);
      return response.json();
    })
    .then(data => {
        console.log("📌 Response from server:", data); // ✅ Log the server response
        setBasket(data.basketItems || []);
    })
    .catch(error => console.error("Error adding to basket:", error));
  };
  

  // ✅ Remove individual item from basket
  const removeFromBasket = (basketItemId) => {
    console.log("Deleting basket item ID:", basketItemId);
    fetch(`http://localhost:8080/api/basket/remove/${basketItemId}`, {
      method: "DELETE",
    })
      .then(response => {
        if(response.ok){
          console.log("item removed");
        }else{
          console.log("failed to remove item");
        }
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
