import React, { useContext, useState } from "react";
import { BasketContext } from "./BasketContext";

const Basket = () => {
  // Destructure confirmOrder from the context along with basket, removeFromBasket, and clearBasket
  const { basket, removeFromBasket, clearBasket, confirmOrder } = useContext(BasketContext);
  const [confirmedOrder, setConfirmedOrder] = useState(null);
  const [timestamp, setTimestamp] = useState(null);

  // Updated function: Calls the context's confirmOrder (which sends the API request)
  const handleConfirmOrder = () => {
    if (basket.length === 0) {
      setConfirmedOrder("No items in the order to confirm!");
      setTimestamp(null);
      return;
    }
    // Call the context confirmOrder function to send the order to the backend
    confirmOrder();

    // Optionally, update local state for UI feedback
    const currentTimestamp = new Date().toLocaleString();
    setConfirmedOrder(basket);
    setTimestamp(currentTimestamp);
  };

  return (
    <div style={{ maxWidth: "900px", margin: "auto", padding: "20px", textAlign: "center", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ fontSize: "32px", fontWeight: "bold" }}>Basket</h1>

      {/* Confirm Order Button at the Top */}
      <button
        onClick={handleConfirmOrder}
        style={{
          marginBottom: "20px",
          padding: "12px 20px",
          backgroundColor: "orange",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
          fontSize: "16px",
          fontWeight: "bold"
        }}
      >
        Confirm Order
      </button>

      {/* Display Confirmed Order Below the Button */}
      {confirmedOrder && (
        <div style={{
          backgroundColor: "#f8f8f8",
          padding: "15px",
          marginBottom: "20px",
          borderRadius: "10px",
          boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)"
        }}>
          <h2 style={{ fontSize: "22px", fontWeight: "bold", marginBottom: "10px" }}>Confirmed Order</h2>
          {typeof confirmedOrder === "string" ? (
            <p style={{ color: "red", fontWeight: "bold" }}>{confirmedOrder}</p>
          ) : (
            <>
              <ul style={{ listStyleType: "none", padding: "0" }}>
                {confirmedOrder.map((item, index) => (
                  <li key={index} style={{ fontSize: "16px", marginBottom: "5px" }}>
                    {item.name} - ${parseFloat(item.price).toFixed(2)}
                  </li>
                ))}
              </ul>
              <p style={{ fontSize: "14px", color: "#555", marginTop: "10px" }}>
                <strong>Confirmed At:</strong> {timestamp}
              </p>
            </>
          )}
        </div>
      )}

      {basket.length === 0 ? (
        <p style={{ fontSize: "18px", color: "#777" }}>Your basket is empty.</p>
      ) : (
        <ul style={{ listStyleType: "none", padding: "0" }}>
          {basket.map((item, index) => (
            <li key={index} style={{ fontSize: "18px", marginBottom: "10px", padding: "10px", backgroundColor: "#fff", borderRadius: "8px", boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)" }}>
              <strong>{item.name ?? "Unknown Item"}</strong> - ${parseFloat(item.price).toFixed(2)}
              <button onClick={() => removeFromBasket(item.id)} style={{
                marginLeft: "10px",
                padding: "5px 10px",
                backgroundColor: "red",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer"
              }}>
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
