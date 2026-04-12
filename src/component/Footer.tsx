import React from "react";

export const theme = {
  background: "#f5f6f8",
  surface: "#ffffff",

  textPrimary: "#1f2937",
  textSecondary: "#6b7280",

  border: "#e5e7eb",

  completedBg: "#ecfdf5",
  completedBorder: "#bbf7d0",
  completedText: "#16a34a",

  readingBg: "#fff7ed",
  readingBorder: "#fed7aa",
  readingText: "#f97316",

  category1Bg: "#eff6ff",
  category1Border: "#bfdbfe",
  category1Text: "#2563eb",

  category2Bg: "#fefce8",
  category2Border: "#fde68a",
  category2Text: "#ca8a04",

  category3Bg: "#fef2f2",
  category3Border: "#fecaca",
  category3Text: "#dc2626",

  progressBg: "#e5e7eb",
  progressFill: "#fb923c",
};

const Card = ({ title, desc }: { title: string; desc: string }) => (
  <div
    style={{
      background: theme.surface,
      border: `1px solid ${theme.border}`,
      borderRadius: 16,
      padding: 20,
      flex: 1,
      minWidth: 250,
    }}
  >
    <h3 style={{ color: theme.textPrimary }}>{title}</h3>
    <p style={{ color: theme.textSecondary }}>{desc}</p>
  </div>
);

// NAVBAR COMPONENT
export const Navbar = () => {
  const navItems = [
    "Home",
    "Srila Prabhupada",
    "Iskcon",
    "Sadhana",
    "Connect Us",
  ];

  return (
    <nav
      style={{
        background: theme.surface,
        borderBottom: `1px solid ${theme.border}`,
        padding: "12px 24px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      {/* Logo / Title */}
      <h2 style={{ color: theme.textPrimary, fontWeight: 600 }}>
       Vrindavan Conscious Living
      </h2>

      {/* Nav Items */}
      <div style={{ display: "flex", gap: 20 }}>
        {navItems.map((item) => (
          <button
            key={item}
            style={{
              background: "transparent",
              border: "none",
              color: theme.textSecondary,
              cursor: "pointer",
              fontSize: 14,
              padding: "6px 8px",
            }}
            onMouseOver={(e) =>
              (e.currentTarget.style.color = theme.textPrimary)
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.color = theme.textSecondary)
            }
          >
            {item}
          </button>
        ))}
      </div>
    </nav>
  );
};

// FOOTER COMPONENT
export const Footer = () => {
  return (
    <footer
      style={{
        background: theme.surface,
        borderTop: `1px solid ${theme.border}`,
        padding: "40px 20px",
        marginTop: 40,
      }}
    >
      {/* Newsletter */}
      <div style={{ textAlign: "center", marginBottom: 30 }}>
        <h3 style={{ color: theme.textPrimary }}>
          Signup for latest news and insights from Spiritual Wisdom
        </h3>
        <div style={{ marginTop: 10 }}>
          <input
            placeholder="Enter your email"
            style={{ padding: 8, marginRight: 10, border: `1px solid ${theme.border}` }}
          />
          <button>Subscribe</button>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 30,
          justifyContent: "space-between",
        }}
      >
        {/* About */}
        <div style={{ maxWidth: 300 }}>
          <h4 style={{ color: theme.textPrimary }}>Logo</h4>
          <p style={{ color: theme.textSecondary }}>
            VCL
          </p>

        </div>

        {/* Resources */}
        <div>
          <h4 style={{ color: theme.textPrimary }}>Resources</h4>
          <ul style={{ color: theme.textSecondary, padding: 0 }}>
            
            <li>Vaishnav Songs</li>
          </ul>
        </div>

        {/* Quick Links */}
        <div>
          <h4 style={{ color: theme.textPrimary }}>Quick Links</h4>
          <ul style={{ color: theme.textSecondary, padding: 0 }}>
            <li>Simple Living High Thinking</li>
           
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 style={{ color: theme.textPrimary }}>Contact Info</h4>
          <p style={{ color: theme.textSecondary }}>VCL@gmail.com</p>
          <p style={{ color: theme.textSecondary }}>+91 89239 28433(10am to 7pm)</p>
          <p style={{ color: theme.textSecondary }}>+91 9760584433</p>
          <p style={{ color: theme.textSecondary }}>
            Delhi Road, Moradabad, India 244001
          </p>
        </div>
      </div>

      {/* Bottom */}
      <div
        style={{
          borderTop: `1px solid ${theme.border}`,
          marginTop: 30,
          paddingTop: 20,
          textAlign: "center",
        }}
      >
        <p style={{ color: theme.textSecondary }}>
          ©2026 Vrindavan Conscious Living. All rights Reserved.
        </p>
        <div style={{ marginTop: 10, color: theme.textSecondary }}>
          Terms And Condition | Privacy Policy | Guest House Cancellation Policy | Contact Us
        </div>
      </div>
    </footer>
  );
};

export default function HomePage() {
  return (
    <div
      style={{
        background: theme.background,
        minHeight: "100vh",
        fontFamily: "sans-serif",
      }}
    >
      {/* HERO */}
      <section
        style={{
          padding: "80px 20px",
          textAlign: "center",
        }}
      >
        <h1 style={{ fontSize: 40, color: theme.textPrimary }}>
          Welcome to Krishna Conscious Life
        </h1>
        <p style={{ color: theme.textSecondary, marginTop: 10 }}>
          Transform your life through chanting, reading & devotion
        </p>

        <div style={{ marginTop: 20 }}>
          <button style={{ marginRight: 10 }}>Start Journey</button>
          <button>Track Sadhana</button>
        </div>
      </section>

      {/* ABOUT */}
      <section style={{ padding: 40 }}>
        
        <p style={{ color: theme.textSecondary }}>
          We are a global spiritual movement dedicated to spreading Krishna
        </p>

        <h2 style={{ marginTop: 20 }}>About Srila Prabhupada</h2>
        <p style={{ color: theme.textSecondary }}>
          Founder-acharya who spread Krishna consciousness all over the world.
        </p>
      </section>

      {/* FEATURES */}
      <section style={{ padding: 40 }}>
        <h2>What You Can Do Here</h2>
        <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
          <Card title="Sadhana Tracker" desc="Track your daily chanting and practices" />
          <Card title="Book Tracker" desc="Track your reading progress" />
          <Card title="Course Tracker" desc="Track your learning journey" />
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section style={{ padding: 40 }}>
        <h2>Philosophy</h2>
        <p style={{ color: theme.textSecondary }}>
          Based on Bhagavad Gita and Srimad Bhagavatam. We are not the body, we
          are the soul.
        </p>
      </section>

      {/* PRACTICES */}
      <section style={{ padding: 40 }}>
        <h2>Daily Practices</h2>
        <ul style={{ color: theme.textSecondary }}>
          <li>Chanting Hare Krishna Mahamantra</li>
          <li>Reading spiritual books</li>
          <li>Association</li>
          {/* <li>Prasadam</li> */}
        </ul>
      </section>

      {/* CONTACT */}
      <section style={{ padding: 40 }}>
        <h2>Connect With Us</h2>
        <input placeholder="Name" style={{ display: "block", marginBottom: 10 }} />
        <input placeholder="Email" style={{ display: "block", marginBottom: 10 }} />
        <textarea placeholder="Message" />
      </section>

      {/* CTA */}
      <section
        style={{
          padding: 40,
          textAlign: "center",
        }}
      >
        <h2>Start Your Spiritual Journey Today</h2>
        <button style={{ marginTop: 10 }}>Sign Up</button>
      </section>

      {/* FOOTER */}
      <footer
        style={{
          padding: 20,
          textAlign: "center",
          borderTop: `1px solid ${theme.border}`,
        }}
      >
        <p style={{ color: theme.textSecondary }}>
          © 2026 Vrindavan Conscious Living
        </p>
      </footer>
    </div>
  );
}
