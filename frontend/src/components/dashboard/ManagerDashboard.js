import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./dashboards.css";

/**
 * ManagerDashboard component provides the manager with an interface to manage workers, orders, waiter requests, and customers.
 *
 * @component
 */
const ManagerDashboard = () => {
  const navigate = useNavigate();
  // State management for various dashboard data
  const [workers, setWorkers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [waiterRequests, setWaiterRequests] = useState([]);
  const [orderTimes, setOrderTimes] = useState({});
  const [orderItems, setOrderItems] = useState({});
  const [expandedOrder, setExpandedOrder] = useState(null);
  const [customers, setCustomers] = useState([]);

  const currentManagerName = localStorage.getItem("username") || "Unknown";

  // Initial data fetch and setup polling
  useEffect(() => {
    fetchWorkers();
    fetchOrders();
    fetchWaiterRequests();
    fetchCustomers();
    const interval = setInterval(() => {
      fetchOrders();
      fetchWaiterRequests();
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  /**
   * Fetches workers data from the backend or sessionStorage if available, then updates state.
   *
   * @async
   * @function
   */
  const fetchWorkers = async () => {
    try {
      const storedWorkers = sessionStorage.getItem("workers");

      if (storedWorkers) {
        setWorkers(JSON.parse(storedWorkers));
      } else {
        const response = await fetch("http://localhost:8080/api/auth/all");
        const data = await response.json();
        setWorkers(data);
        sessionStorage.setItem("workers", JSON.stringify(data));
      }
    } catch (error) {
      console.error("Error fetching workers: ", error);
    }
  };

  /**
   * Fetches all orders and their time data from the backend.
   *
   * @async
   * @function
   */
  const fetchOrders = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/orders/all");
      if (response.ok) {
        const allOrders = await response.json();
        setOrders(allOrders);
        // Fetch time data for each order
        const times = {};
        await Promise.all(
          allOrders.map(async (order) => {
            try {
              const res = await fetch(
                `http://localhost:8080/api/order-times/${order.orderId}`
              );
              if (res.ok) {
                const timeData = await res.json();
                times[order.orderId] = timeData;
              }
            } catch (err) {
              console.error(
                "Error fetching order time for order",
                order.orderId,
                err
              );
            }
          })
        );
        setOrderTimes(times);
      }
    } catch (error) {
      console.error("Error fetching orders:", error);
    }
  };

  /**
   * Fetches active waiter requests from the backend.
   *
   * @async
   * @function
   */
  const fetchWaiterRequests = async () => {
    try {
      const response = await fetch(
        "http://localhost:8080/api/waiter-requests/active"
      );
      if (response.ok) {
        const data = await response.json();
        setWaiterRequests(data);
      }
    } catch (error) {
      console.error("Error fetching active requests:", error);
    }
  };

  /**
   * Fetches all customers from the backend.
   *
   * @async
   * @function
   */
  const fetchCustomers = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/users/customers");
      if (response.ok) {
        const data = await response.json();
        setCustomers(data);
      }
    } catch (error) {
      console.error("Error fetching customers: ", error);
    }
  };

  /**
   * Handles the navigation to the user registration page.
   *
   * @function
   */
  const handleRegisterClick = () => {
    navigate("/register");
  };

  /**
   * Deletes a worker after confirmation and updates the workers list.
   *
   * @async
   * @function
   * @param {string} workerId - The ID of the worker to be deleted.
   */
  const handleDelete = async (workerId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this worker?"
    );
    if (confirmDelete) {
      try {
        const response = await fetch(
          `http://localhost:8080/api/auth/delete/${workerId}`,
          {
            method: "DELETE",
          }
        );

        if (response.ok) {
          const updatedWorkers = workers.filter(
            (worker) => worker.id !== workerId
          );
          setWorkers(updatedWorkers);
          sessionStorage.setItem("workers", JSON.stringify(updatedWorkers));
        } else {
          console.error("Failed to delete worker");
        }
      } catch (error) {
        console.error("Error deleting worker: ", error);
      }
    }
  };

  /**
   * Deletes a customer after confirmation and updates the customer list.
   *
   * @async
   * @function
   * @param {string} customerId - The ID of the customer to be deleted.
   */
  const deleteCustomer = async (customerId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this customer?"
    );
    if (confirmDelete) {
      try {
        const response = await fetch(
          `http://localhost:8080/api/users/delete/${customerId}`,
          {
            method: "DELETE",
          }
        );

        if (response.ok) {
          const updatedCustomers = customers.filter(
            (customer) => customer.id !== customerId
          );
          setCustomers(updatedCustomers);
        } else {
          console.error("Failed to delete customer");
        }
      } catch (error) {
        console.error("Error deleting customer: ", error);
      }
    }
  };

  /**
   * Clears a specific waiter request and refreshes the list of active requests.
   *
   * @async
   * @function
   * @param {string} id - The ID of the waiter request to clear.
   */
  const clearRequest = async (id) => {
    try {
      await fetch(`http://localhost:8080/api/waiter-requests/clear/${id}`, {
        method: "PUT",
      });
      fetchWaiterRequests();
    } catch (error) {
      console.error("Error clearing request:", error);
    }
  };

  /**
   * Computes the relative time (in seconds, minutes, hours, or days) from a timestamp to the current time.
   *
   * @function
   * @param {string} dateTimeStr - The timestamp string to compute the relative time for.
   * @returns {string} - The relative time in human-readable format (e.g., "5 minutes ago").
   */
  const getRelativeTime = (dateTimeStr) => {
    if (!dateTimeStr) return "N/A";
    const now = new Date();
    const then = new Date(dateTimeStr);
    const diff = now - then;
    const diffSeconds = Math.floor(diff / 1000);
    if (diffSeconds < 60)
      return `${diffSeconds} second${diffSeconds !== 1 ? "s" : ""} ago`;
    const diffMinutes = Math.floor(diff / (1000 * 60));
    if (diffMinutes < 60)
      return `${diffMinutes} minute${diffMinutes !== 1 ? "s" : ""} ago`;
    const diffHours = Math.floor(diff / (1000 * 60 * 60));
    if (diffHours < 24)
      return `${diffHours} hour${diffHours !== 1 ? "s" : ""} ago`;
    const diffDays = Math.floor(diff / (1000 * 60 * 60 * 24));
    return `${diffDays} day${diffDays !== 1 ? "s" : ""} ago`;
  };

  /**
   * Filters workers by their role.
   *
   * @function
   * @returns {Array} - Array of workers filtered by role (MANAGER, KITCHEN_STAFF, or WAITER).
   */
  const managers = workers.filter((worker) => worker.role === "MANAGER");
  const kitchenStaff = workers.filter(
    (worker) => worker.role === "KITCHEN_STAFF"
  );
  const waiters = workers.filter((worker) => worker.role === "WAITER");

  const renderWaiterRequestTable = () => (
    <div>
      <h2>Waiter Requests</h2>
      {waiterRequests.length > 0 ? (
        <ul>
          {waiterRequests
            .filter((req) => req.waiterUsername !== currentManagerName)
            .map((request) => (
              <li
                key={request.id}
                style={{
                  marginBottom: "1rem",
                  border: "1px solid #ccc",
                  padding: "1rem",
                }}
              >
                <strong>Request ID:</strong> {request.id} <br />
                <strong>Waiter:</strong> {request.waiterUsername} <br />
                <strong>Active:</strong> {request.active ? "Yes" : "No"} <br />
                {request.active && (
                  <button
                    onClick={() => clearRequest(request.id)}
                    style={{
                      backgroundColor: "green",
                      color: "white",
                      padding: "8px 16px",
                      border: "none",
                      borderRadius: "5px",
                      cursor: "pointer",
                      marginTop: "10px",
                    }}
                  >
                    Mark as Done
                  </button>
                )}
              </li>
            ))}
        </ul>
      ) : (
        <p>No active requests.</p>
      )}
    </div>
  );

  // Render the workers table (Managers, Kitchen Staff, and Waiters)
  const renderTable = (title, data) => (
    <div>
      <h2>{title}</h2>
      <table className="dashboard-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Role</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.length > 0 ? (
            data.map((worker, index) => (
              <tr
                key={worker.id}
                style={{
                  backgroundColor: index % 2 === 0 ? "#ecf0f1" : "white",
                  transition: "background-color 0.3s ease",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.backgroundColor = "#dcdde1")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.backgroundColor =
                    index % 2 === 0 ? "#ecf0f1" : "white")
                }
              >
                <td>{worker.id}</td>
                <td>{worker.username}</td>
                <td>
                  {worker.role[0] +
                    worker.role.substring(1).toLowerCase().replace("_", " ")}
                </td>
                <td>
                  <button
                    className="delete-button"
                    onClick={() => handleDelete(worker.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4">No {title.toLowerCase()} found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );

  const renderCustomerTable = () => (
    <div>
      <h2>Customers</h2>
      <table className="dashboard-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {customers.length > 0 ? (
            customers.map((customer, index) => (
              <tr key={customer.id}>
                <td>{customer.id}</td>
                <td>{customer.name}</td>
                <td>
                  <button
                    onClick={() => deleteCustomer(customer.id)}
                    style={{
                      backgroundColor: "red",
                      color: "white",
                      padding: "8px 16px",
                      border: "none",
                      borderRadius: "5px",
                      cursor: "pointer",
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="2">No customers found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );

  return (
    <div>
      <h1>Manager Dashboard</h1>
      <h2>Management Options</h2>
      <div style={{ marginBottom: "1rem" }}>
        <p>Register a new user for the system</p>
        <button
          onClick={handleRegisterClick}
          onMouseEnter={(e) => (e.target.style.backgroundColor = "#c0392b")}
          onMouseLeave={(e) => (e.target.style.backgroundColor = "#e74c3c")}
        >
          Register New User
        </button>
      </div>

      {renderTable("Managers", managers)}
      {renderTable("Kitchen Staff", kitchenStaff)}
      {renderTable("Waiters", waiters)}

      <h2>Orders</h2>
      {orders.length > 0 ? (
        orders.map((order) => {
          const orderTime = orderTimes[order.orderId];
          const isExpanded = expandedOrder === order.orderId;

          const cancelOrClearButton =
            order.status === "CANCELLED" || order.status === "COMPLETED" ? (
              <button
                onClick={() => handleClearOrder(order.orderId)}
                style={{
                  backgroundColor: "green",
                  color: "white",
                  padding: "8px 16px",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                  marginLeft: "10px",
                }}
              >
                Clear Order
              </button>
            ) : (
              <button
                onClick={() => handleCancelOrder(order.orderId)}
                style={{
                  backgroundColor: "red",
                  color: "white",
                  padding: "8px 16px",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                  marginLeft: "10px",
                }}
              >
                Cancel Order
              </button>
            );

          return (
            <div
              key={order.orderId}
              style={{
                marginBottom: "1rem",
                border: "1px solid #ccc",
                padding: "1rem",
              }}
            >
              <p>
                <strong>Order #{order.orderId}</strong> - Status: {order.status}
                {order.orderReady && (
                  <span
                    style={{
                      color: "green",
                      marginLeft: "10px",
                      fontWeight: "bold",
                    }}
                  >
                    (Ready)
                  </span>
                )}
              </p>
              <div>{cancelOrClearButton}</div>
            </div>
          );
        })
      ) : (
        <p>No orders available.</p>
      )}

      {renderWaiterRequestTable()}

      {renderCustomerTable()}

      <style>
        {`
  @import url('https://fonts.googleapis.com/css?family=Poppins:400,500,600,700,800,900');
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { font-family: 'Poppins', sans-serif; background-color: #1f2029; color:rgb(111, 109, 117); }
    `}
      </style>
    </div>
  );
};

export default ManagerDashboard;
