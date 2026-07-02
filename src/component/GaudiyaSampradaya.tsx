import React from "react";
import panchtatavaImg from "../images/panchtatava.jpg";
import { theme } from "./Navbar";


export default function GaudiyaSampradaya({ imageLeft = false }: { imageLeft?: boolean }) {
  

  const container: React.CSSProperties = {
    padding: 28,
    background: theme.background,
    minHeight: "70vh",
    boxSizing: "border-box",
    marginTop:"50px",
    color: theme.textPrimary,
  };

  const imgStyle: React.CSSProperties = {
    width: "100%",
    maxWidth: 360,
    height: "auto",
    borderRadius: 12,
    objectFit: "cover",
    marginBottom: 500,
    boxShadow: "0 10px 30px rgba(0,0,0,0.12)",
  };

  return (
    <div style={container}>
      <div
        style={{
          display: "flex",
          flexDirection: imageLeft ? "row" : "row-reverse",
          gap: 18,
          alignItems: "center",
          maxWidth: 980,
          margin: "0 auto",
        }}
      >
        <img src={panchtatavaImg} alt="Gaudiya Sampradaya" style={imgStyle} />


        <div style={{ width: "100%" }}>
          <h1
            style={{ margin: 0, fontSize: 28, color: theme.textPrimary, textAlign: "left" }}
          >
            Gaudiya Vaishnava Philosophy
          </h1>

          <p style={{ color: theme.textSecondary, maxWidth: 920, textAlign: "left" }}>
            A Living Tradition of Bhakti from Krishna to Caitanya.
          </p>

          <div style={{ marginTop: 12, color: theme.textSecondary, lineHeight: 1.7, textAlign: "left" }}>
            <p><strong>Mission</strong><br />To spread the holy names of Lord Krishna and inspire pure devotional service worldwide.</p>

            <p><strong>Vision</strong><br />To build a global community rooted in love, devotion, and the teachings of Gaudiya Vaishnavism.</p>

            <p>
              The Gaudiya Vaishnava tradition is rooted in the original Brahma-Madhva Sampradāya, a disciplic succession that begins with Lord Krishna Himself. This eternal lineage flows through Lord Brahma, then to Narada Muni, followed by Śrīla Vyāsadeva, and continues through many exalted ācāryas. Later, this line was enriched and illuminated by the teachings of Śrī Madhvācārya, a great devotee and philosopher who firmly established the principles of devotional monotheism (bhakti).
            </p>

            <p>
              In the 15th century, this spiritual current took a profound turn with the divine appearance of Śrī Caitanya Mahāprabhu in Navadvīpa, Bengal. Śrī Caitanya is accepted by His followers as Kṛṣṇa Himself in the mood of a devotee, who came to teach by example the process of pure devotional service (bhakti-yoga). Due to His appearance in the region of Gaura-deśa (Bengal), this lineage came to be known as the Gaudiya Vaishnava Sampradāya.
            </p>

            <p>
              The core philosophical teaching of the Gaudiya Vaishnava tradition, as propagated by Śrī Caitanya Mahāprabhu and His followers, is known as Acintya Bhedābheda Tattva — the doctrine of “inconceivable simultaneous oneness and difference.” According to this philosophy, the living entities (jīvas) and the Supreme Lord (Bhagavān Śrī Kṛṣṇa) are simultaneously one in quality and different in identity. This understanding harmonizes the personal and impersonal aspects of the Absolute Truth and establishes loving devotional service (bhakti) as the supreme goal of life.
            </p>

            <p>
              Under the modern-day guidance of Śrīla A.C. Bhaktivedanta Swami Prabhupāda, the founder-ācārya of the International Society for Krishna Consciousness (ISKCON), the Gaudiya Vaishnava philosophy has spread all over the world, delivering the message of Lord Caitanya — chanting the holy names of Kṛṣṇa — to every town and village.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
