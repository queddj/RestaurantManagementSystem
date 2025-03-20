import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./dashboards.css";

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

  const handleDelete = async (workerId) => {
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
        //Remove deleted worker from session storage

        sessionStorage.setItem("workers", JSON.stringify(updatedWorkers));
      } else {
        console.error("Failed to delete worker");
      }
    } catch (error) {
      console.error("Error deleting worker: ", error);
    }
  };

  const managers = workers.filter((worker) => worker.role === "MANAGER");
  const kitchenStaff = workers.filter(
    (worker) => worker.role === "KITCHEN_STAFF"
  );
  const waiters = workers.filter((worker) => worker.role === "WAITER");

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
              <td>No {title.toLowerCase()} found</td>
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
    </div>
  );
};

export default ManagerDashboard;
