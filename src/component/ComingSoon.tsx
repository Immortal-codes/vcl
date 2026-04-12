import React from "react";
import gaur from "../images/GaurNitai.jpg";

export default function ComingSoon({ message = "Coming Soon" }: { message?: string }) {
  return (
    <div className="coming-soon-root">
      <style>{`
        .coming-soon-root { box-sizing: border-box; display:flex; align-items:center; justify-content:center; min-height:70vh; padding:24px; }
        .coming-soon-card { display:flex; flex-direction:column; align-items:center; gap:12px; max-width:100%; }

        .coming-soon-img { width:180px; height:180px; border-radius:12px; object-fit:cover; box-shadow:0 10px 30px rgba(0,0,0,0.12); animation:float 3s ease-in-out infinite; }
        .coming-soon-title { font-size:22px; font-weight:700; letter-spacing:1px; animation:pulse 1.8s ease-in-out infinite; text-align:center; }
        .coming-soon-sub { color:#6b7280; font-size:14px; margin-top:6px; text-align:center; max-width:60ch; }

        @media (min-width:640px) {
          .coming-soon-root { padding:32px; min-height:72vh; }
          .coming-soon-img { width:220px; height:220px; }
          .coming-soon-title { font-size:28px; }
        }

        @media (min-width:1024px) {
          .coming-soon-root { padding:40px; min-height:78vh; }
          .coming-soon-card { gap:18px; }
          .coming-soon-img { width:320px; height:320px; }
          .coming-soon-title { font-size:34px; }
          .coming-soon-sub { font-size:16px; }
        }

        @keyframes float { 0% { transform: translateY(0) } 50% { transform: translateY(-8px) } 100% { transform: translateY(0) } }
        @keyframes pulse { 0% { opacity: 0.6; transform: scale(1) } 50% { opacity: 1; transform: scale(1.03) } 100% { opacity: 0.6; transform: scale(1) } }
      `}</style>

      <div className="coming-soon-card">
        <img src={gaur} alt="Gaur Nitai" className="coming-soon-img" />

        <div>
          <div className="coming-soon-title">{message}</div>
          <div className="coming-soon-sub">This section is being prepared — stay tuned.</div>
        </div>
      </div>
    </div>
  );
}
