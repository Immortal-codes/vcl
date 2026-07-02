import React from "react";
import shadgowswamiImg from "../images/shadgowswami.jpg";
import { theme } from "./Navbar";


export default function OurPhilosophy({ imageLeft = true }: { imageLeft?: boolean }) {
  

  const container: React.CSSProperties = {
    padding: 20,
    background: theme.background,
    minHeight: "auto",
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
          gap: 24,
          alignItems: "center",
          maxWidth: 980,
          margin: "0 auto",
        }}
      >
        <img src={shadgowswamiImg} alt="Our Philosophy" style={imgStyle} />


        <div>
          <h1 style={{ margin: 0, fontSize: 28, color: theme.textPrimary }}>Our Philosophy</h1>

          <p style={{ color: theme.textSecondary, maxWidth: 720 }}>
            Based on Bhakti-yoga, compassion, and service.
          </p>

          <div style={{ marginTop: 12, color: theme.textSecondary, lineHeight: 1.6 }}>
            <p>
              Our philosophy centers on the teachings of the Bhagavad-gita and Srimad-Bhagavatam, emphasizing devotion (bhakti) to Krishna. We encourage daily sadhana, congregational chanting, scriptural study, and compassionate service to others as practical expressions of spiritual life.
            </p>
            <p>
              This path is accessible to all irrespective of background — it offers a practical framework for cultivating love of God, ethical living, and a supportive spiritual community.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
