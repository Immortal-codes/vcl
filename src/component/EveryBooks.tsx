import React from "react";
import { Link } from "react-router-dom";
import { theme } from "./Navbar";
import prabhupada from "../images/narshingbhagwan.jpg";
import allLogo from "../images/logo.png";
import banner from "../images/Banner Logo.jpg";
import gaur from "../images/gourgovindmaharaj.jpg";
import hero from "../images/HeroSectionBanner.jpg";
import radhanath from "../images/radhanathswamimaharaj.jpg";
import gkm from "../images/gkm.jpg";
import lsm from "../images/lsm.jpg";
import ism from "../images/ism.jpg";
import sbksm from "../images/sbksm.jpg";
import bsm from "../images/bsm.webp";
import rsd from "../images/rsd.jpeg";
import vb from "../images/vb.jpeg";
import spb from "../images/spb.jpeg";

export default function EveryBooks() {
  const container: React.CSSProperties = {
    padding: 18,
    background: theme.surface,
    color: theme.textPrimary,
    borderRadius: 8,
  };

  const authors = [
    { id: 1, name: "A. C. Bhaktivedanta Swami Prabhupada", img: prabhupada },
    { id: 2, name: "H.H. Gour Govinda Swami Maharaja", img: gaur },
    { id: 3, name: "H.H. Radhanath Swami Maharaja", img: radhanath },
    { id: 4, name: "H.H. Gopal Krishna Goswami Maharaja", img: banner },
    { id: 5, name: "H.H. Lokanath Swami Maharaja", img: hero },
    { id: 6, name: "H.H. Indradyumna Swami Maharaja", img: banner },
    { id: 7, name: "H.H. Keshava Swami", img: sbksm },

    { id: 8, name: "Other Devotional Books", img: spb },
    { id: 9, name: "Online Reading (Free Books)", img: vb },
    { id: 10, name: "Voice Books", img: rsd },
    { id: 11, name: "H.H. Bhanu Swami Maharaja", img: bsm },

    { id: 12, name: "Free PDF Books", img: allLogo },
  ];

  return (
    <div style={container}>
      <style>{`
        .books-grid { display:grid; grid-template-columns: repeat(1, 1fr); gap:22px; max-width:1200px; margin:0 auto; }

        .card-wrap { perspective: 1200px; }
  .card { background: #fff; border-radius: 14px; padding: 24px; height: 260px; display:flex; flex-direction:column; gap:12px; align-items:center; justify-content:center; box-shadow: 0 8px 20px rgba(15,23,42,0.08); border: 1px solid ${theme.border}; transform-style: preserve-3d; transition: transform 400ms cubic-bezier(.2,.9,.3,1), box-shadow 300ms; text-align:center }
  .card:hover { transform: translateY(-8px) rotateX(6deg) rotateY(-6deg); box-shadow: 0 20px 40px rgba(15,23,42,0.12); }

.author-img { width:120px; height:120px; border-radius: 12px; object-fit:cover; object-position: top center; flex:0 0 auto }
  .author-name { font-weight:700; color: ${theme.textPrimary}; font-size:18px; margin-top: 6px }
  .author-sub { color: ${theme.textSecondary}; font-size:13px; margin-top:4px }

  @media (min-width:640px) { .books-grid { grid-template-columns: repeat(2, 1fr); } .card { padding:28px; height: 260px } }
  @media (min-width:960px) { .books-grid { grid-template-columns: repeat(3, 1fr); } .card { padding:32px; height: 260px } }
      `}</style>

      <h2 style={{ marginTop: 0 }}>All Books by Author</h2>
      <p style={{ color: theme.textSecondary }}>Explore books grouped by author and category.</p>

      <div className="books-grid" style={{ marginTop: 12 }}>
        {authors.map((a) => (
          <div key={a.id} className="card-wrap">
            {a.id === 1 ? (
              <a
                href="https://transcendstore.com/books/english"
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <div className="card" role="button" style={{ cursor: "pointer" }}>
                  <img src={"/src/images/SrilaprabhupadaReading.jpg"} alt={a.name} className="author-img" />
                  <div>
                    <div className="author-name">{a.name}</div>
                    <div className="author-sub">Author & Devotional Writings</div>
                  </div>
                </div>
              </a>
            ) : a.id === 2 ? (
              <a
                href="https://gopaljiu.org/shop/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <div className="card" role="button" style={{ cursor: "pointer" }}>
                  <img src={a.img} alt={a.name} className="author-img" />
                  <div>
                    <div className="author-name">{a.name}</div>
                    <div className="author-sub">Author & Devotional Writings</div>
                  </div>
                </div>
              </a>
            ) : a.id === 3 ? (
              <a
                href="https://www.amazon.in/stores/Radhanath-Swami/author/B00ISCNTYG/allbooks"
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <div className="card" role="button" style={{ cursor: "pointer" }}>
                  <img src={a.img} alt={a.name} className="author-img" />
                  <div>
                    <div className="author-name">{a.name}</div>
                    <div className="author-sub">Author & Devotional Writings</div>
                  </div>
                </div>
              </a>
            ) : a.id === 4 ? (
              <a
                href="https://gkgoswami.com/books/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <div className="card" role="button" style={{ cursor: "pointer" }}>
                  <img src={gkm} alt={a.name} className="author-img" />
                  <div>
                    <div className="author-name">{a.name}</div>
                    <div className="author-sub">Author & Devotional Writings</div>
                  </div>
                </div>
              </a>
            ) : a.id === 5 ? (
              <a
                href="https://lokanathswami.com/books/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <div className="card" role="button" style={{ cursor: "pointer" }}>
                  <img src={lsm} alt={a.name} className="author-img" />
                  <div>
                    <div className="author-name">{a.name}</div>
                    <div className="author-sub">Author & Devotional Writings</div>
                  </div>
                </div>
              </a>
            ) : a.id === 6 ? (
              <a
                href="https://www.amazon.com/stores/Indradyumna-Swami/author/B079PW9PF3?ref=ap_rdr&isDramIntegrated=true&shoppingPortalEnabled=true"
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <div className="card" role="button" style={{ cursor: "pointer" }}>
                  <img src={ism} alt={a.name} className="author-img" />
                  <div>
                    <div className="author-name">{a.name}</div>
                    <div className="author-sub">Author & Devotional Writings</div>
                  </div>
                </div>
              </a>
            ) : a.id === 7 ? (
              <a
                href="https://www.keshavaswami.com/#books"
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <div className="card" role="button" style={{ cursor: "pointer" }}>
                  <img src={a.img} alt={a.name} className="author-img" />
                  <div>
                    <div className="author-name">{a.name}</div>
                    <div className="author-sub">Author & Devotional Writings</div>
                  </div>
                </div>
              </a>
            ) : a.id === 8 ? (
              <a
                href="https://www.goldenagemedia.in/product-category/books/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <div className="card" role="button" style={{ cursor: "pointer" }}>
                  <img src={a.img} alt={a.name} className="author-img" />
                  <div>
                    <div className="author-name">{a.name}</div>
                    <div className="author-sub">Author & Devotional Writings</div>
                  </div>
                </div>
              </a>
            ) : a.id === 9 ? (
              <a
                href="https://vedabase.io/en/library/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <div className="card" role="button" style={{ cursor: "pointer" }}>
                  <img src={a.img} alt={a.name} className="author-img" />
                  <div>
                    <div className="author-name">{a.name}</div>
                    <div className="author-sub">Author & Devotional Writings</div>
                  </div>
                </div>
              </a>
            ) : a.id === 10 ? (
              <a
                href="https://voicepublication.in/collections/all"
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <div className="card" role="button" style={{ cursor: "pointer" }}>
                  <img src={a.img} alt={a.name} className="author-img" />
                  <div>
                    <div className="author-name">{a.name}</div>
                    <div className="author-sub">Author & Devotional Writings</div>
                  </div>
                </div>
              </a>
            ) : a.id === 11 ? (
              <a
                href="https://www.amazon.in/stores/author/B01F1JK6W6?gridFormat=hardcover%2Cpaperback&gridSort=popularity"
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <div className="card" role="button" style={{ cursor: "pointer" }}>
                  <img src={a.img} alt={a.name} className="author-img" />
                  <div>
                    <div className="author-name">{a.name}</div>
                    <div className="author-sub">Author & Devotional Writings</div>
                  </div>
                </div>
              </a>
            ) : a.id === 12 ? (
              <Link to="/free-pdf-books" style={{ textDecoration: "none", color: "inherit" }}>
                <div className="card" role="button" style={{ cursor: "pointer" }}>
                  <img src={a.img} alt={a.name} className="author-img" />
                  <div>
                    <div className="author-name">{a.name}</div>
                    <div className="author-sub">Author & Devotional Writings</div>
                  </div>
                </div>
              </Link>
            ) : (
              <div className="card">
                <img src={a.img} alt={a.name} className="author-img" />
                <div>
                  <div className="author-name">{a.name}</div>
                  <div className="author-sub">Author & Devotional Writings</div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
