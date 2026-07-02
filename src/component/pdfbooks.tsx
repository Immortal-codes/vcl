import React from "react";
import { theme } from "./Navbar";

export default function PdfBooks() {
  const rootStyle: React.CSSProperties = {
    // @ts-ignore
    ['--surface' as any]: theme.surface,
    // @ts-ignore
    ['--border' as any]: theme.border,
    // @ts-ignore
    ['--textPrimary' as any]: theme.textPrimary,
    // @ts-ignore
    ['--textSecondary' as any]: theme.textSecondary,
  };

  const cards = [
    "Srila Prabhupada Book PDF",
    "Comming Soon",
    "Comming Soon",
    "Comming Soon",
    "Comming Soon",
    "Comming Soon",
  ];

  return (
    <div style={rootStyle} className="pdfbooks-root">
      <style>{`
        .pdfbooks-root { padding: 12px; background: var(--surface); }
        .pdf-grid { display:grid; grid-template-columns: repeat(1, 1fr); gap:22px; max-width:1200px; margin:0 auto; }
        .card-wrap { perspective: 1200px; }
        .card { background: #fff; border-radius: 14px; padding: 24px; min-height: 180px; display:flex; flex-direction:column; justify-content:center; align-items:center; box-shadow: 0 8px 20px rgba(15,23,42,0.08); border: 1px solid var(--border); transform-style: preserve-3d; transition: transform 400ms cubic-bezier(.2,.9,.3,1), box-shadow 300ms; }
        .card:hover { transform: translateY(-8px) rotateX(6deg) rotateY(-6deg); box-shadow: 0 20px 40px rgba(15,23,42,0.12); }
        .card-title { font-size: 18px; font-weight:700; color: var(--textPrimary); }
        .card-sub { font-size: 13px; color: var(--textSecondary); margin-top:8px }
        @media (min-width:640px) { .pdf-grid { grid-template-columns: repeat(2, 1fr); } .card { padding:28px; min-height:200px } }
        @media (min-width:960px) { .pdf-grid { grid-template-columns: repeat(3, 1fr); } .card { padding:32px; min-height:220px } }
      `}</style>

      <div className="pdf-grid">
        {cards.map((c, idx) => (
          <div key={c} className="card-wrap">
            {idx === 0 ? (
              <div
                className="card"
                role={"button"}
                tabIndex={0}
                style={{ cursor: "pointer" }}
              >
                <div className="card-title" style={{ textAlign: "center" }}>
                  {c}
                </div>
                <div className="card-sub" style={{ textAlign: "center" }}>
                  
                </div>
              </div>
            ) : (
              <div className="card" role={"button"} tabIndex={0} style={{ cursor: "pointer" }}>
                <div className="card-title" style={{ textAlign: "center" }}>{c}</div>
                <div className="card-sub" style={{ textAlign: "center" }}></div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
