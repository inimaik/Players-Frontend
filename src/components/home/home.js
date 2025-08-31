import React from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div style={{ textAlign: "center", padding: "30px" }}>
      <h1 style={{ color: "#1e3a8a", marginBottom: "20px" }}>
        Player Management System
      </h1>

      <img
        src="https://cdn-icons-png.flaticon.com/512/861/861512.png" // sample image, replace with your own
        alt="Players"
        style={{ width: "200px", marginBottom: "20px" }}
      />

      <div>
        <button
          onClick={() => navigate("/add")}
          style={{
            background: "#facc15",
            border: "none",
            padding: "10px 20px",
            borderRadius: "8px",
            fontSize: "16px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          ➕ Add Player
        </button>
      </div>
    </div>
  );
}
