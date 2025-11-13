import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const [username, setUser] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:3000/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    const data = await res.json();
    alert(data.message || data.err);
  };

  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      minHeight: "100vh",
      backgroundColor: "#f0f2f5"
    }}>
      <div style={{
        padding: "40px",
        borderRadius: "8px",
        boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
        backgroundColor: "#ffffff",
        width: "100%",
        maxWidth: "350px",
        textAlign: "center"
      }}>
        <h2 style={{ color: "#1877f2", marginBottom: "30px" }}>Signup Page</h2>
        <form onSubmit={handleSignup} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
          <input
            style={{
              padding: "12px",
              borderRadius: "6px",
              border: "1px solid #ddd",
              fontSize: "16px"
            }}
            placeholder="Username"
            value={username}
            onChange={(e) => setUser(e.target.value)}
          /><br style={{ display: "none" }}/> {/* Hidden line break */}

          <input
            style={{
              padding: "12px",
              borderRadius: "6px",
              border: "1px solid #ddd",
              fontSize: "16px"
            }}
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          /><br style={{ display: "none" }}/> {/* Hidden line break */}

          <button
            type="submit"
            style={{
              padding: "12px",
              borderRadius: "6px",
              border: "none",
              backgroundColor: "#1877f2",
              color: "white",
              fontSize: "18px",
              cursor: "pointer",
              fontWeight: "bold"
            }}
          >
            Signup
          </button>
        </form>

        <p style={{ marginTop: "20px" }}>
          <a href="/" style={{ textDecoration: "none", color: "#1877f2", fontWeight: "600" }}>Go to Login</a>
        </p>
      </div>
    </div>
  );
}