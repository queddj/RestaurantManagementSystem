import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const ManagerDashboard = () => {
  const navigate = useNavigate();
  const [workers, setWorkers] = useState([]);

  useEffect(() => {
    fetchWorkers();
  }, []);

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

  const handleRegisterClick = () => {
    navigate("/register");
  };

  const managers = workers.filter((worker) => worker.role === "MANAGER");
  const kitchenStaff = workers.filter(
    (worker) => worker.role === "KITCHEN_STAFF"
  );
  const waiters = workers.filter((worker) => worker.role === "WAITER");

  const renderTable = (title, data) => (
    <div style={{ marginBottom: "30px" }}>
      <h2
        style={{
          padding: "10px",
          borderRadius: "5px",
        }}
      >
        {title}
      </h2>
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          marginTop: "10px",
          boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
          borderRadius: "10px",
          overflow: "hidden",
        }}
      >
        <thead>
          <tr
            style={{
              backgroundColor: "#34495e",
              color: "white",
              textAlign: "left",
            }}
          >
            <th style={{ padding: "12px" }}>ID</th>
            <th style={{ padding: "12px" }}>Name</th>
            <th style={{ padding: "12px" }}>Role</th>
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
                <td
                  style={{ padding: "12px", borderBottom: "1px solid #bdc3c7" }}
                >
                  {worker.id}
                </td>
                <td
                  style={{ padding: "12px", borderBottom: "1px solid #bdc3c7" }}
                >
                  {worker.username}
                </td>
                <td
                  style={{
                    padding: "12px",
                    borderBottom: "1px solid #bdc3c7",
                    textTransform: "capitalize",
                  }}
                >
                  {worker.role[0] +
                    worker.role.substring(1).toLowerCase().replace("_", " ")}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan={4}
                style={{
                  textAlign: "center",
                  padding: "12px",
                  backgroundColor: "#f8f9fa",
                }}
              >
                No {title.toLowerCase()} found
              </td>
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
          style={{
            marginTop: "10px",
            padding: "10px 20px",
            backgroundColor: "#e74c3c",
            color: "white",
            border: "none",
            cursor: "pointer",
            borderRadius: "5px",
            transition: "background-color 0.3s ease",
          }}
          onMouseEnter={(e) => (e.target.style.backgroundColor = "#c0392b")}
          onMouseLeave={(e) => (e.target.style.backgroundColor = "#e74c3c")}
        >
          Register New User
        </button>
      </div>

      {renderTable("Managers", managers)}
      {renderTable("Kitchen Staff", kitchenStaff)}
      {renderTable("Waiters", waiters)}
    </div>
  );
};

export default ManagerDashboard;
