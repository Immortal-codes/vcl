import React from "react";
import { theme } from "./Navbar";
import smallbooks from "../images/smallbooks.jpg";


export default function SrilaPrabhupadaBookReadingClub({ onClose }: { onClose?: () => void }) {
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
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", gap: 12 }}>
        <div>
          <h2 style={{ margin: 0 }}>🌸 Hare Krishna 🌸</h2>
          <h3 style={{ marginTop: 8 }}>Srila Prabhupada Book Reading Club — Daily 15–20 minutes</h3>
        </div>
        {onClose && (
          <button onClick={onClose} style={{ background: "transparent", border: 0, fontSize: 20, cursor: "pointer" }} aria-label="Close">✕</button>
        )}
      </div>

      <div style={{ marginTop: 12, color: theme.textSecondary, lineHeight: 1.6 }}>
        <img
          src={smallbooks}
          alt="smallbooks"
          style={{ width: "100%", maxWidth: 860, height: "auto", display: "block", margin: "0 auto 16px", borderRadius: 10, objectFit: "cover" }}

        />
        <p>
          Welcome to the <strong>Srila Prabhupada Book Reading Club</strong>, a peaceful online community dedicated to reading and understanding the timeless teachings of A. C. Bhaktivedanta Swami Prabhupada. Every day, we come together for just 15–20 minutes to read Śrīla Prabhupāda’s small books, reflect on spiritual wisdom, and grow through positive association and meaningful discussions.
        </p>


        <p>
          In today’s busy life, even a few minutes of sincere reading can bring peace, clarity, discipline, and inner growth. Whether you are new to spiritual reading or already familiar with Krishna consciousness, everyone is warmly welcome to join and progress together in a simple and uplifting environment.
        </p>

        <ul>
          <li>📖 Daily 15–20 minute reading sessions</li>
          <li>🤝 Spiritual discussions & positive association</li>
          <li>🌱 Simple daily habit for inner peace & growth</li>
          <li>🕰 Time: 09:45 PM – 10:00 PM</li>
          <li>📍 Mode: Online via Google Meet</li>
          <li>🔗 Meeting link shared 10 minutes before the session</li>
          <li>⏰ Kindly join by 9:55 PM so we can begin on time</li>
        </ul>

        <p style={{ marginTop: 8 }}><em>✨ “Small daily reading can bring great transformation.”</em></p>

        <div style={{ display: "flex", justifyContent: "center", marginTop: 18 }}>
          <a
            href="https://chat.whatsapp.com/FNrB4clrgdk4eB96pzPZ73?mode=gi_t"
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
            Join the reading club
          </a>
        </div>

      </div>
    </div>
  );
}
