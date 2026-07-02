import React from "react";
import EveryBooks from "./EveryBooks";
import { Link } from "react-router-dom";

export default function AllBooks() {
  return (
    <div style={{ padding: 28, maxWidth: 1100, margin: "0 auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1 style={{ margin: 0 }}>All Books</h1>
        <Link to="/" style={{ textDecoration: "none" }}>Home</Link>
      </div>

      <div style={{ marginTop: 18 }}>
        <EveryBooks />
      </div>
    </div>
  );
}
