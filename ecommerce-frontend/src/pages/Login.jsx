import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    const res = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();
    if (!res.ok) {
      setError(data.message || "Login failed");
      return;
    }

    localStorage.setItem("token", data.accessToken);
    navigate("/products");
  };

  return (
    <div style={pageStyle}>
      <form style={cardStyle} onSubmit={handleLogin}>
        <h2 style={{ marginBottom: "20px", textAlign: "center" }}>
          Login
        </h2>

        {error && (
          <div style={errorBox}>
            {error}
          </div>
        )}

        <label style={labelStyle}>Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={inputStyle}
          required
        />

        <label style={labelStyle}>Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={inputStyle}
          required
        />

        <button type="submit" style={buttonStyle}>
          Login
        </button>
      </form>
    </div>
  );
}

/* STYLES */

const pageStyle = {
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "#111",
};

const cardStyle = {
  width: "350px",
  padding: "25px",
  background: "#1f1f1f",
  borderRadius: "12px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.5)",
  display: "flex",
  flexDirection: "column",
};

const labelStyle = {
  fontSize: "14px",
  marginBottom: "5px",
  color: "#bbb",
};

const inputStyle = {
  padding: "10px",
  fontSize: "15px",
  marginBottom: "15px",
  borderRadius: "6px",
  border: "1px solid #444",
  background: "#2a2a2a",
  color: "white",
  outline: "none",
};

const buttonStyle = {
  padding: "12px",
  background: "#0066ff",
  color: "white",
  fontSize: "16px",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  marginTop: "10px",
};

const errorBox = {
  background: "#ff3b3b",
  padding: "10px",
  borderRadius: "6px",
  color: "white",
  marginBottom: "15px",
  textAlign: "center",
};
3