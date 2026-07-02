import React from "react";
import prabhupadaImg from "../images/SrilaPrabhupada.jpg";
import { theme } from "./Navbar";


export default function SrilaPrabhupada({ imageLeft = true }: { imageLeft?: boolean }) {
  

  const container: React.CSSProperties = {
    padding: 28,
    background: theme.background,
    minHeight: "70vh",
    boxSizing: "border-box",
    color: theme.textPrimary,
  };

  const imgStyle: React.CSSProperties = {
    width: "100%",
    maxWidth: 360,
    height: "auto",
    borderRadius: 12,
    objectFit: "cover",
    boxShadow: "0 10px 30px rgba(0,0,0,0.12)",
  };

  return (
    <div style={container}>
      <div
        style={{
          display: "flex",
          flexDirection: imageLeft ? "row" : "row-reverse",
          gap:5,

          maxHeight: 360,
          maxWidth: 980,
          margin: "0 auto",
        }}
      >
        <img src={prabhupadaImg} alt="Srila Prabhupada" style={imgStyle} />

        <div style={{ width: "100%" }}>

          <h1
            style={{ margin: 0, fontSize: 28, color: theme.textPrimary, textAlign: "left" }}
          >
            Srila A.C. Bhaktivedanta Swami Prabhupada
          </h1>

          <p
            style={{ color: theme.textSecondary, maxWidth: 920, textAlign: "left" }}
          >
            Founder-acharya of the International Society for Krishna Consciousness (ISKCON).
          </p>

          <div style={{ marginTop: 12, color: theme.textSecondary, lineHeight: 1.7, textAlign: "left" }}>
            <p><strong>Founder Acharya</strong></p>

            <p>
              His Divine Grace A.C. Bhaktivedanta Swami Prabhupada (1896–1977) was the visionary founder of the International Society for Krishna Consciousness (ISKCON). At age sixty-nine he began a mission to bring Krishna consciousness to the world, translating and commenting on key Vedic texts and establishing temples globally.
            </p>

            <p>
              <strong>Early Life and Spiritual Awakening</strong><br />
              Born on September 1, 1896 in Calcutta as Abhay Charan De, he met his spiritual master Srila Bhaktisiddhanta Sarasvati Thakura in 1922, who instructed him to spread Lord Chaitanya's teachings in English worldwide.
            </p>

            <p>
              Though initially engaged in family life and business, he later took sannyasa and dedicated himself to translating scriptures, producing authoritative editions of the Bhagavad-gita and Srimad-Bhagavatam.
            </p>

            <p>
              <strong>The Journey to the West</strong><br />
              In 1965 he sailed to New York with little money and a suitcase of books. Despite hardships, his sincerity attracted many seekers. In 1966 he founded ISKCON and set forth its mission to propagate spiritual knowledge and practice.
            </p>

            <p>
              <strong>Legacy</strong><br />
              Between 1966 and 1977 he established temples worldwide, authored more than 70 books, and inspired thousands of disciples. His teachings emphasize bhakti-yoga, the guru-disciple tradition, simple living and high thinking, and the chanting of the Hare Krishna maha-mantra.
            </p>

            <p>
              Today ISKCON continues his work through temples, educational projects, and humanitarian efforts such as Food for Life.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
