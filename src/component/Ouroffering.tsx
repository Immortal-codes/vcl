import React from "react";
import { theme } from "./Navbar";
import { useNavigate } from "react-router-dom";

export default function Ouroffering() {
  const rootStyle: React.CSSProperties = {
    // pass theme colors into CSS variables
    // casting to any for CSS custom properties
    // @ts-ignore
    ['--surface' as any]: theme.surface,
    ['--border' as any]: theme.border,
    ['--textPrimary' as any]: theme.textPrimary,
    ['--textSecondary' as any]: theme.textSecondary,
    ['--progressFill' as any]: theme.progressFill,
  };

  // create 12 cards; first card is the Srila Prabhupada Reading Club
  const cards = Array.from({ length: 12 }).map((_, i) => {
    if (i === 0)
      return {
        id: i,
        title: "15 minutes Daily Srila Prabhupada books Reading",
        subtitle: "Daily short reading & discussion",
        special: true,
      };
    if (i === 1)
      return {
        id: i,
        title: "Mantra Meditation",
        subtitle: "Daily 15 minutes chanting",
        special: false,
      };
    return { id: i, title: "Comming Soon", subtitle: "Comming Soon" };
  });

  const navigate = useNavigate();

  return (
    <div style={rootStyle} className="ouroffering-root">
      <style>{`
        .ouroffering-root { padding: 32px; background: var(--surface); min-height: 72vh; box-sizing: border-box; }
        .ouroffering-title { font-size: 28px; color: var(--textPrimary); font-weight:700; margin-bottom:18px; text-align:center }

        .cards-grid { display:grid; grid-template-columns: repeat(1, 1fr); gap:22px; max-width:1200px; margin:0 auto; }

        /* 3D card look */
        .card-wrap { perspective: 1200px; }
  .card { background: #fff; border-radius: 14px; padding: 24px; min-height: 180px; display:flex; flex-direction:column; justify-content:center; align-items:center; box-shadow: 0 8px 20px rgba(15,23,42,0.08); border: 1px solid var(--border); transform-style: preserve-3d; transition: transform 400ms cubic-bezier(.2,.9,.3,1), box-shadow 300ms; }
        .card:hover { transform: translateY(-8px) rotateX(6deg) rotateY(-6deg); box-shadow: 0 20px 40px rgba(15,23,42,0.12); }

        .card-title { font-size: 18px; font-weight:700; color: var(--textPrimary); }
        .card-sub { font-size: 13px; color: var(--textSecondary); margin-top:8px }

  @media (min-width:640px) { .cards-grid { grid-template-columns: repeat(2, 1fr); } .card { padding:28px; min-height:200px } }
  @media (min-width:960px) { .cards-grid { grid-template-columns: repeat(3, 1fr); } .card { padding:32px; min-height:220px } }
    /* modal */
    .modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.4); display:flex; align-items:center; justify-content:center; z-index:50 }
    .modal { background: #fff; border-radius: 12px; max-width:820px; width: calc(100% - 40px); padding: 22px 28px; box-shadow: 0 20px 60px rgba(0,0,0,0.28); position: relative }
    .modal-close { position:absolute; right:12px; top:12px; background:transparent; border:0; font-size:18px; cursor:pointer }
    .modal-content { color: var(--textPrimary); line-height:1.6 }
      `}</style>

      <div className="ouroffering-title">Our Offerings</div>

      <div className="cards-grid">
        {cards.map((c) => (
            <div key={c.id} className="card-wrap">
              <div
                className="card"
                role={c.special ? "button" : undefined}
                tabIndex={c.special ? 0 : -1}
                onClick={() => {
                  console.log("Ouroffering: card clicked", c.id);
                  if (c.special) navigate("/srilaprabhupadabookclub");
                  else if (c.id === 1) navigate("/mantrameditation");
                }}
                onKeyDown={(e) => {
                  if (c.special && (e.key === "Enter" || e.key === " ")) navigate("/srilaprabhupadabookclub");
                  else if (c.id === 1 && (e.key === "Enter" || e.key === " ")) navigate("/mantrameditation");
                }}
                style={{ cursor: c.special ? "pointer" : "default" }}
              >
                <div className="card-title" style={{ textAlign: c.special ? "center" : undefined }}>{c.title}</div>
                <div className="card-sub" style={{ textAlign: c.special ? "center" : undefined }}>{c.subtitle || "Comming Soon"}</div>
              </div>
            </div>
          )
        )}
      </div>

      {/* navigation now leads to a dedicated page for the reading club */}
    </div>
  );
}
