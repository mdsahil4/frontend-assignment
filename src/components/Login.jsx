import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  // 🌙 Detect dark mode from body class
  const isDark = document.body.classList.contains("dark");

  const handleLogin = () => {
    if (username && password) {
      localStorage.setItem("token", "dummy-token");
      navigate("/dashboard");
    } else {
      alert("Please enter username and password");
    }
  };

  return (
    <div
      style={{
        width: "350px",
        margin: "120px auto",
        padding: "25px",
        background: isDark ? "#1e1e1e" : "#fff",
        color: isDark ? "#fff" : "#000",
        borderRadius: "8px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        textAlign: "center",
      }}
    >
      <h2 style={{ marginBottom: "20px" }}>Login</h2>

      <input
        placeholder="Username"
        onChange={(e) => setUsername(e.target.value)}
        style={{
          width: "100%",
          padding: "10px",
          marginBottom: "15px",
          background: isDark ? "#333" : "#fff",
          color: isDark ? "#fff" : "#000",
          border: "1px solid #ccc",
        }}
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
        style={{
          width: "100%",
          padding: "10px",
          marginBottom: "20px",
          background: isDark ? "#333" : "#fff",
          color: isDark ? "#fff" : "#000",
          border: "1px solid #ccc",
        }}
      />

      <button
        onClick={handleLogin}
        style={{
          width: "100%",
          padding: "10px",
          background: "#1976d2",
          color: "#fff",
          border: "none",
          cursor: "pointer",
          borderRadius: "4px",
        }}
      >
        Login
      </button>
    </div>
  );
}

export default Login;
