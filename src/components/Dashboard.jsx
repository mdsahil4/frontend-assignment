import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // 🌙 Dark mode state (saved in localStorage)
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "light"
  );

  // Apply theme to body
  useEffect(() => {
    document.body.className = theme === "dark" ? "dark" : "";
    localStorage.setItem("theme", theme);
  }, [theme]);

  // Fetch users
  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await axios.get(
        "https://jsonplaceholder.typicode.com/users"
      );
      setUsers(res.data);
    } catch {
      setError("Unable to fetch users. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Logout
  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  // Loader
  if (loading) {
    return (
      <div style={{ textAlign: "center", marginTop: "100px" }}>
        <h3>Fetching users, please wait…</h3>
      </div>
    );
  }

  // Error
  if (error) {
    return (
      <div style={{ textAlign: "center", marginTop: "100px" }}>
        <p>{error}</p>
        <button onClick={fetchUsers}>Retry</button>
      </div>
    );
  }

  return (
    <div
      style={{
        width: "700px",
        margin: "40px auto",
        background: theme === "dark" ? "#1e1e1e" : "#fff",
        color: theme === "dark" ? "#fff" : "#000",
        padding: "25px",
        borderRadius: "8px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: "1px solid #ddd",
          paddingBottom: "10px",
          marginBottom: "20px",
        }}
      >
        <h2>Dashboard</h2>

        <div>
          {/* Dark Mode Toggle */}
          <button
            onClick={() =>
              setTheme(theme === "light" ? "dark" : "light")
            }
            style={{
              marginRight: "10px",
              padding: "8px 12px",
              background: "#1976d2",
              color: "#fff",
              border: "none",
              cursor: "pointer",
              borderRadius: "4px",
            }}
          >
            {theme === "dark" ? "Light Mode" : "Dark Mode"}
          </button>

          {/* Logout */}
          <button
            onClick={logout}
            style={{
              padding: "8px 12px",
              background: "#d32f2f",
              color: "#fff",
              border: "none",
              cursor: "pointer",
              borderRadius: "4px",
            }}
          >
            Logout
          </button>
        </div>
      </div>

      <p style={{ color: "#888" }}>
        Welcome! Below is the list fetched from a public API.
      </p>

      <ul>
        {users.map((user) => (
          <li key={user.id} style={{ padding: "6px 0" }}>
            {user.name}
          </li>
        ))}
      </ul>

      <p style={{ marginTop: "30px", fontSize: "12px", color: "#999" }}>
        Data powered by JSONPlaceholder API
      </p>
    </div>
  );
}

export default Dashboard;
