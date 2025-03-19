import React, { useContext } from "react";
import { BasketContext } from "./BasketContext";

const Basket = () => {
  const { basket, confirmOrder, removeFromBasket, clearBasket } = useContext(BasketContext);

  return (
    <div style={{ maxWidth: "900px", margin: "auto", padding: "20px", textAlign: "center" }}>
      <h1 style={{ fontSize: "32px", fontWeight: "bold" }}>Basket</h1>

      {/* Confirm Order Button */}
      <button
        onClick={async () => {
          const confirmed = await confirmOrder();
          if (confirmed) {
            alert("Order confirmed!");
          } else {
            alert("There was an issue confirming your order.");
          }
        }}
        style={{
          marginBottom: "10px",
          padding: "12px 20px",
          backgroundColor: "orange",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer"
        }}
      >
        Confirm Order
      </button>

      {/* Optional Clear Basket Button */}
      <button
        onClick={() => clearBasket()}
        style={{
          marginBottom: "20px",
          marginLeft: "10px",
          padding: "12px 20px",
          backgroundColor: "gray",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer"
        }}
      >
        Clear Basket
      </button>

      {/* Basket Items */}
      {basket.length === 0 ? (
        <p style={{ fontSize: "18px", color: "#777" }}>Your basket is empty.</p>
      ) : (
        <ul style={{ listStyleType: "none", padding: "0" }}>
          {basket.map((item, index) => (
            <li
              key={index}
              style={{
                fontSize: "18px",
                marginBottom: "10px",
                padding: "10px",
                backgroundColor: "#fff",
                borderRadius: "8px",
                boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center"
              }}
            >
              <div>
                <strong>{item.name ?? "Unknown Item"}</strong> - ${item.price.toFixed(2)} x {item.quantity}
              </div>

              <button
                onClick={() => removeFromBasket(item.id)}
                style={{
                  padding: "6px 12px",
                  backgroundColor: "red",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer"
                }}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Basket;
