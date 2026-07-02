import React from "react";
import vclImage from "../images/Banner Logo.jpg";
import { theme } from "./Navbar";


export default function VrindavanConsciousLiving({ imageLeft = false }: { imageLeft?: boolean }) {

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
        <img src={vclImage} alt="Vrindavan Conscious Living" style={imgStyle} />


        <div>


            <h1 style={{ margin: 0, fontSize: 28, color: theme.textPrimary }}>Vrindavan Conscious Living</h1>

            <p style={{ color: theme.textSecondary, maxWidth: 720 }}>
              A community dedicated to spreading Krishna consciousness through practice, education, and compassionate service.
            </p>

            <div style={{ marginTop: 12, color: theme.textSecondary, lineHeight: 1.6 }}>
              <p>
                Vrindavan Conscious Living (VCL) is focused on building supportive spiritual communities that practise bhakti-yoga, promote scriptural study, and encourage devotional service in daily life. We run study groups, outreach, and events to make spiritual practice accessible.
              </p>
              <p>
                Our activities include kirtan, book distribution, mentorship programmes, and local satsang — all designed to help people develop love of God and live with greater purpose and compassion.
              </p>
            </div>


        </div>
      </div>
    </div>
  );
}
