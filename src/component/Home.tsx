import heroBanner from "../images/HeroSectionBanner.jpg";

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

export default function HomePage() {
  return (
    <div
      style={{
        background: theme.background,
        minHeight: "100vh",
        fontFamily: "sans-serif",
      }}
    >
      {/* HERO - full width Vrindavan forest image (no cropping) */}
      <section style={{ padding: 0, textAlign: "center" }}>
        <img
          src={heroBanner}
          alt="Hero Banner"
          style={{ width: "100%", height: "auto", display: "block" }}
        />

        <div style={{ position: "relative", marginTop: -120, padding: "0 20px" }}>
          <h1 style={{ fontSize: 40, color: "#fff", textShadow: "0 2px 8px rgba(0,0,0,0.6)" }}>
            Welcome to Vrindavan Conscious Life
          </h1>
          <p style={{ color: "rgba(255,255,255,0.95)", marginTop: 10 }}>
            Transform your life through the teachings of Vaishnav Phillosphy
          </p>

          <div style={{ marginTop: 20 }}>
            {/* <button style={{ marginRight: 10 }}>Start Journey</button> */}
            {/* <button>Track Sadhana</button> */}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      {/* <section style={{ padding: 40 }}>
        <h2>About VCL</h2>
        <p style={{ color: theme.textSecondary }}>
         VCL is a global spiritual movement dedicated to spreading Krishna
          consciousness worldwide.
        </p>

        <h2 style={{ marginTop: 20 }}>About Srila Prabhupada</h2>
        <p style={{ color: theme.textSecondary }}>
          Founder-acharya who spread Krishna consciousness all over the world.
        </p>
      </section> */}

      {/* FEATURES */}
      {/* <section style={{ padding: 40 }}>
        <h2>What You Can Do Here</h2>
       
        <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
          <Card title="Sadhana Tracker" desc="Track your daily chanting and practices" />
          <Card title="Reading Tracker" desc="Track your reading progress" />
          <Card title="Hearing Tracker" desc="Track your learning journey" />
          <Card title="Book Distribution Tracker" desc="Track your learning journey" />
        </div>
      </section> */}

      {/* PHILOSOPHY */}
      {/* <section style={{ padding: 40 }}>
        <h2>Philosophy</h2>
        <p style={{ color: theme.textSecondary }}>
          Based on Bhagavad Gita and Srimad Bhagavatam. We are not the body, we
          are the soul.
        </p>
      </section> */}

      {/* PRACTICES */}
      {/* <section style={{ padding: 40 }}>
        <h2>Daily Practices</h2>
        <ul style={{ color: theme.textSecondary }}>
          <li>Chanting Hare Krishna Mahamantra</li>
          <li>Reading spiritual books</li>
          <li>Satsang</li>
          <li>Prasadam</li>
        </ul>
      </section> */}

      {/* CONTACT */}
      {/* <section style={{ padding: 40 }}>
        <h2>Connect With Us</h2>
        <input placeholder="Name" style={{ display: "block", marginBottom: 10 }} />
        <input placeholder="Email" style={{ display: "block", marginBottom: 10 }} />
        <textarea placeholder="Message" />
      </section> */}

      {/* CTA */}
      {/* <section
        style={{
          padding: 40,
          textAlign: "center",
        }}
      >
        <h2>Start Your Spiritual Journey Today</h2>
        <button style={{ marginTop: 10 }}>Sign Up</button>
      </section> */}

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
