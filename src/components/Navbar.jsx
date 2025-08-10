import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ padding: "10px", backgroundColor: "#0077b6", color: "white" }}>
      <Link to="/" style={{ color: "white", marginRight: "15px", textDecoration: "none" }}>
        Home
      </Link>
    </nav>
  );
}
