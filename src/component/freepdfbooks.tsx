import React from "react";
import PdfBooks from "./pdfbooks";
import { Link } from "react-router-dom";

export default function FreePDFBooks() {
  return (
    <div style={{ padding: 18 }}>
      <h2 style={{ marginTop: 0 }}>Free PDF Books</h2>
      <p>Collection of freely available PDFs.</p>
      <PdfBooks />

      <div style={{ marginTop: 18 }}>
        <Link to="/all-books" style={{ color: "#0b5cff" }}>Back to All Books</Link>
      </div>
    </div>
  );
}
