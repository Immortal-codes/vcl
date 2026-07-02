import React from "react";
import { theme } from "./Navbar";
import { Link } from "react-router-dom";
import chanting from "../images/chanting.jpg";




export default function MantraMeditation() {
  const container: React.CSSProperties = {
    background: theme.surface,
    color: theme.textPrimary,
    padding: 20,
    borderRadius: 12,
    maxWidth: 980,
    margin: "18px auto",
    boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
  };

  return (
    <div style={container}>
      <img
        src={chanting}
        alt="chanting"
        style={{ width: "100%", maxWidth: 920, height: "auto", display: "block", margin: "0 auto 14px", borderRadius: 12, objectFit: "cover" }}
      />

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", gap: 12 }}>

        <div>
          <h2 style={{ margin: 0 }}>🌸 Hare Krishna 🌸</h2>
          <h3 style={{ marginTop: 8 }}>Mantra Meditation — Daily 15 minutes chanting</h3>
        </div>
        <Link to="/offerings" style={{ textDecoration: "none" }}>
          <button style={{ background: "transparent", border: 0, fontSize: 18, cursor: "pointer" }} aria-label="Back">← Back</button>
        </Link>
      </div>

      <div style={{ marginTop: 12, color: theme.textSecondary, lineHeight: 1.6 }}>
        <p>
          Welcome to our <strong>Daily Chanting Association</strong>, a peaceful online gathering where we come together to chant the holy names and strengthen our spiritual practice through the association of devotees. Every day, we spend just 15 minutes chanting <strong>2 rounds of the Hare Krishna Mahamantra</strong>, helping the mind become calm, focused, and spiritually uplifted.
        </p>


        <p>
          In today’s busy life, even a small amount of sincere chanting can bring peace, positivity, clarity, and inner happiness. Whether you are new to chanting or already practicing regularly, everyone is warmly welcome to join and chant together in a simple and encouraging environment.
        </p>

        <ul>
          <li>🕉 Daily 15-minute chanting session</li>
          <li>📿 Chanting of 2 rounds together</li>
          <li>🤝 Positive spiritual association & encouragement</li>
          <li>🌱 Simple daily habit for peace and devotion</li>
          <li>🕰 Time: 07:00 AM IST – 07:15 AM IST</li>
          <li>📍 Mode: Online via Google Meet</li>
          <li>🔗 Meeting link shared 5 minutes before the session</li>
          <li>⏰ Kindly join by 6:58 AM IST so we can begin on time</li>
        </ul>

        <p style={{ marginTop: 8 }}><em>✨ “A few minutes of sincere chanting can transform the heart and mind.”</em></p>

        <div style={{ display: "flex", justifyContent: "center", marginTop: 18 }}>
          <a
            href="https://chat.whatsapp.com/JmnNiyYEwlrDvOitmw74TU?mode=gi_t"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              textDecoration: "none",
              background: "#25D366",
              color: "#fff",
              fontWeight: 700,
              padding: "12px 18px",
              borderRadius: 999,
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              boxShadow: "0 10px 25px rgba(37, 211, 102, 0.25)",
            }}
          >
            <span style={{ fontSize: 18 }}>💬</span>
            Join Mantra Meditation
          </a>
        </div>

      </div>
    </div>
  );
}
