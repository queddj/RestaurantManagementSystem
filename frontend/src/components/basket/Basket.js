import React, { useContext, useRef } from "react";
import { BasketContext } from "./BasketContext";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import { Toast } from "bootstrap";
import WaiterSelection from "./WaiterSelection";

/**
 * Basket component displays the user's shopping basket,
 * allows the user to confirm the order, and interacts with
 * the BasketContext to manage basket operations like adding,
 * removing, and clearing items.
 *
 * @component
 */
const Basket = () => {
  // Access basket state and operations from context
  const {
    basket,
    confirmOrder,
    removeFromBasket,
    clearBasket,
    selectedWaiter,
  } = useContext(BasketContext);
  const toastRef = useRef(null);

  /**
   * Handles the order confirmation process. Calls the `confirmOrder` function
   * from context and shows a success notification if the order is confirmed.
   * Displays an alert if there is an issue with the order confirmation.
   *
   * @async
   * @function
   * @returns {Promise<void>}
   */
  const handleConfirmOrder = async () => {
    const confirmed = await confirmOrder();
    if (confirmed) {
      const toastInstance = new Toast(toastRef.current);
      toastInstance.show(); // Show success notification
    } else {
      alert("There was an issue confirming your order.");
    }
  };

  return (
    <div style={{ maxWidth: "900px", margin: "auto", padding: "20px" }}>
      <h1 style={{ fontSize: "32px", fontWeight: "bold" }}>Basket</h1>

      {/* Waiter selection component */}
      <WaiterSelection />
      {selectedWaiter && (
        <div style={{ marginTop: "10px", fontSize: "18px", color: "green" }}>
          <strong>Selected Waiter:</strong> {selectedWaiter.username}
        </div>
      )}

      {/* Order confirmation buttons */}
      <button
        onClick={handleConfirmOrder}
        disabled={!selectedWaiter}
        style={{
          marginBottom: "10px",
          padding: "12px 20px",
          backgroundColor: "orange",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Confirm Order
      </button>

      <button
        onClick={clearBasket}
        style={{
          marginBottom: "20px",
          marginLeft: "10px",
          padding: "12px 20px",
          backgroundColor: "gray",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Clear Basket
      </button>

      <div className="position-fixed bottom-0 end-0 p-3" style={{ zIndex: 11 }}>
        <div
          ref={toastRef}
          className="toast hide"
          role="alert"
          aria-live="assertive"
          aria-atomic="true"
        >
          <div className="toast-header">
            <strong className="me-auto">Order Confirmation</strong>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="toast"
              aria-label="Close"
            ></button>
          </div>
          <div className="toast-body">Your order has been confirmed!</div>
        </div>
      </div>

      {/* Basket items list */}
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
                alignItems: "center",
              }}
            >
              <div>
                <strong>{item.name ?? "Unknown Item"}</strong> - $
                {item.price.toFixed(2)} x {item.quantity}
              </div>

              <button
                onClick={() => removeFromBasket(item.id)}
                style={{
                  padding: "6px 12px",
                  backgroundColor: "red",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                }}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}

      {/* Global styling */}
      <style>
        {`
          @import url('https://fonts.googleapis.com/css?family=Poppins:400,500,600,700,800,900');
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body { font-family: 'Poppins', sans-serif; background-color: #1f2029; color: #c4c3ca; }
        `}
      </style>
    </div>
  );
};

export default Basket;
