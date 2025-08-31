import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "10px 20px",
        background: "#1e3a8a",
        color: "white",
      }}
    >
      {/* Left side - Title */}
      <span style={{ fontWeight: "bold" }}>Player App</span>

      {/* Right side - Links */}
      <div>
        <Link
          to="/"
          style={{
            color: "white",
            marginRight: "15px",
            textDecoration: "none",
          }}
        >
          Home
        </Link>
        <Link
          to="/view-players"
          style={{ color: "white", marginRight: "15px" }}
        >
          View
        </Link>
        <Link to="/add" style={{ color: "white" }}>
          Add
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
