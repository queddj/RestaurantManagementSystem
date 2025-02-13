import React, { useContext } from "react";
import { BasketContext } from "./BasketContext";

const Basket = () => {
  const { basket, removeFromBasket, clearBasket } = useContext(BasketContext);

  console.log("Current Basket State:", basket);

  return (
    <div style={{ maxWidth: "600px", margin: "auto", padding: "20px", textAlign: "center" }}>
      <h2>Your Basket</h2>

      {basket.length === 0 ? (
        <p>Your basket is empty.</p>
      ) : (
        <div>
          {basket.map((item) => (
            <div key={item.id} style={{ padding: "10px", borderBottom: "1px solid #ddd" }}>
              <h3>{item.menuItem?.name || "Unknown Item"}</h3>
              <p>Quantity: {item.quantity}</p>
              <p>Price: {item.menuItem?.price || "N/A"}</p>
              <button onClick={() => removeFromBasket(item.id)} style={{
                padding: "5px 10px",
                backgroundColor: "red",
                color: "white",
                border: "none",
                cursor: "pointer",
                margin: "5px"
              }}>
                Remove
              </button>
            </div>
          ))}
          <button onClick={clearBasket} style={{
            padding: "10px 20px",
            backgroundColor: "black",
            color: "white",
            border: "none",
            cursor: "pointer",
            marginTop: "20px"
          }}>
            Clear Basket
          </button>
        </div>
      )}
    </div>
  );
};

export default Basket;
