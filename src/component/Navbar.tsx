// import { useState } from "react";
// import { Link } from "react-router-dom";

// export const theme = {
//     background: "#f5f6f8",
//     surface: "#ffffff",

//     textPrimary: "#1f2937",
//     textSecondary: "#6b7280",

//     border: "#e5e7eb",

//     completedBg: "#ecfdf5",
//     completedBorder: "#bbf7d0",
//     completedText: "#16a34a",

//     readingBg: "#fff7ed",
//     readingBorder: "#fed7aa",
//     readingText: "#f97316",

//     category1Bg: "#eff6ff",
//     category1Border: "#bfdbfe",
//     category1Text: "#2563eb",

//     category2Bg: "#fefce8",
//     category2Border: "#fde68a",
//     category2Text: "#ca8a04",

//     category3Bg: "#fef2f2",
//     category3Border: "#fecaca",
//     category3Text: "#dc2626",

//     progressBg: "#e5e7eb",
//     progressFill: "#fb923c",
// };

// export const Navbar = () => {
//     const [showDropdown, setShowDropdown] = useState(false);

//     const aboutItems = [
//         { name: "About ISKCON", path: "/about/iskcon" },
//         { name: "Srila Prabhupada", path: "/about/prabhupada" },
//         { name: "Gaudiya Sampradaya", path: "/about/gaudiya" },
//         { name: "Our Philosophy", path: "/about/philosophy" },
//         { name: "Spiritual Wisdom", path: "/about/wisdom" },

//     ];

//     return (
//         <nav
//             style={{
//                 background: theme.surface,
//                 borderBottom: `1px solid ${theme.border}`,
//                 padding: "12px 32px",
//                 display: "flex",
//                 alignItems: "center",
//                 justifyContent: "space-between",
//                 position: "sticky",
//                 top: 0,
//                 zIndex: 1000,
//             }}
//         >
//             {/* LEFT - LOGO */}
//             <h2 style={{ color: theme.textPrimary, fontWeight: 600 }}>
//                 Spiritual Wisdom
//             </h2>

//             {/* CENTER - NAV LINKS */}
//             <div style={{ display: "flex", gap: 30, alignItems: "center" }}>
//                 {/* Home */}
//                 <Link
//                     to="/"
//                     style={{ textDecoration: "none", color: theme.textSecondary }}
//                 >
//                     Home
//                 </Link>

//                 {/* About Dropdown */}
//                 <div
//                     style={{ position: "relative" }}
//                     onMouseEnter={() => setShowDropdown(true)}
//                     onMouseLeave={() => setShowDropdown(false)}
//                 >
//                     <span
//                         style={{
//                             cursor: "pointer",
//                             color: theme.textSecondary,
//                         }}
//                     >
//                         Who we are ▾
//                     </span>

//                     {showDropdown && (
//                         <div
//                             style={{
//                                 position: "absolute",
//                                 top: "30px",
//                                 left: 0,
//                                 background: theme.surface,
//                                 border: `1px solid ${theme.border}`,
//                                 borderRadius: 12,
//                                 padding: 10,
//                                 minWidth: 220,
//                                 boxShadow: "0 10px 20px rgba(0,0,0,0.05)",
//                             }}
//                         >
//                             {aboutItems.map((item) => (
//                                 <Link
//                                     key={item.name}
//                                     to={item.path}
//                                     style={{
//                                         display: "block",
//                                         padding: "8px 12px",
//                                         textDecoration: "none",
//                                         color: theme.textSecondary,
//                                         borderRadius: 8,
//                                     }}
//                                     onMouseOver={(e) =>
//                                         (e.currentTarget.style.background = theme.background)
//                                     }
//                                     onMouseOut={(e) =>
//                                         (e.currentTarget.style.background = "transparent")
//                                     }
//                                 >
//                                     {item.name}
//                                 </Link>
//                             ))}
//                         </div>
//                     )}
//                 </div>
//                 {/* Tracker */}
//                 <Link
//                     to="/what we do"
//                     style={{ textDecoration: "none", color: theme.textSecondary }}
//                 >
//                     What we do
//                 </Link>

//                 <Link
//                     to="/tracker"
//                     style={{ textDecoration: "none", color: theme.textSecondary }}
//                 >
//                    Our Books
//                 </Link>

//                 <Link
//                     to="/tracker"
//                     style={{ textDecoration: "none", color: theme.textSecondary }}
//                 >
//                      Our Offerings
//                 </Link>
//                 <Link
//                     to="/tracker"
//                     style={{ textDecoration: "none", color: theme.textSecondary }}
//                 >
//                     Track Your Journey 
//                 </Link>
//             </div>

//             {/* RIGHT - ACTION BUTTONS */}
//             <div style={{ display: "flex", gap: 12 }}>
//                 {/* Join Us */}
//                 <button
//                     style={{
//                         padding: "8px 16px",
//                         borderRadius: 8,
//                         border: `1px solid ${theme.border}`,
//                         background: "transparent",
//                         color: theme.textPrimary,
//                         cursor: "pointer",
//                     }}
//                 >
//                     Join Us
//                 </button>

//                 {/* Donate */}
//                 <button
//                     style={{
//                         padding: "8px 16px",
//                         borderRadius: 8,
//                         border: "none",
//                         background: theme.progressFill,
//                         color: "#fff",
//                         cursor: "pointer",
//                     }}
//                 >
//                     Donate Us
//                 </button>
//             </div>
//         </nav>
//     );
// };

// export default  Navbar;



import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import bannerLogo from "../images/Banner Logo.jpg";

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

export const Navbar = () => {
    const [showDropdown, setShowDropdown] = useState(false);
    const aboutRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        function handleDocClick(e: MouseEvent) {
            const target = e.target as Node;
            if (aboutRef.current && !aboutRef.current.contains(target)) {
                setShowDropdown(false);
            }
        }

        document.addEventListener("click", handleDocClick);
        return () => document.removeEventListener("click", handleDocClick);
    }, []);

    // export const theme = {
    //     background: "#f5f6f8",
    //     surface: "#ffffff",

    //     textPrimary: "#1f2937",
    //     textSecondary: "#6b7280",

    //     border: "#e5e7eb",

    //     completedBg: "#ecfdf5",
    //     completedBorder: "#bbf7d0",
    //     completedText: "#16a34a",

    //     readingBg: "#fff7ed",
    //     readingBorder: "#fed7aa",
    //     readingText: "#f97316",

    //     category1Bg: "#eff6ff",
    //     category1Border: "#bfdbfe",
    //     category1Text: "#2563eb",

    //     category2Bg: "#fefce8",
    //     category2Border: "#fde68a",
    //     category3Text: "#dc2626",

    //     progressBg: "#e5e7eb",
    //     progressFill: "#fb923c",
    // };

    const aboutItems = [
       
        { name: "Srila Prabhupada", path: "/about/prabhupada" },
        { name: "Gaudiya Sampradaya", path: "/about/gaudiya" },
        { name: "Our Philosophy", path: "/about/philosophy" },
        { name: "Vrindavan Conscious Living", path: "/about/wisdom" },
    ];

    const linkStyle = {
        textDecoration: "none",
        color: theme.textSecondary,
        fontSize: 14,
    };

    return (
        <nav
            style={{
                background: theme.surface,
                borderBottom: `1px solid ${theme.border}`,
                padding: "10px 20px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                position: "sticky",
                top: 0,
                zIndex: 1000,
            }}
        >
            {/* LOGO (banner image placed flush to left) */}
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <img
                    src={bannerLogo}
                    alt="Banner Logo"
                    style={{ height: 56, width: "auto", objectFit: "contain", display: "block", marginLeft: 0 }}
                />
            </div>

            {/* NAV LINKS */}
            <div style={{ display: "flex", gap: 28, alignItems: "center" }}>

                <Link to="/" style={linkStyle}>Home</Link>

                {/* Dropdown */}
                <div style={{ position: "relative" }} ref={aboutRef}>
                    <div style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                        <Link to="/about" style={{ textDecoration: "none", color: theme.textSecondary, fontSize: 14 }}>About Us</Link>
                        <button
                            aria-label="Toggle About menu"
                            onClick={(e) => { e.stopPropagation(); setShowDropdown((s) => !s); }}
                            style={{ background: "none", border: "none", padding: 4, cursor: "pointer" }}
                        >
                            <svg
                                width="14"
                                height="14"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                style={{ color: "#888888" }}
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M19 9l-7 7-7-7"
                                />
                            </svg>
                        </button>
                    </div>

                    {showDropdown && (
                        <div
                            style={{
                                position: "absolute",
                                top: "32px",
                                left: 0,
                                background: theme.surface,
                                border: `1px solid ${theme.border}`,
                                borderRadius: 12,
                                padding: 10,
                                minWidth: 220,
                                boxShadow: "0 10px 20px rgba(0,0,0,0.08)",
                            }}
                        >
                            {aboutItems.map((item) => (
                                <Link
                                    key={item.name}
                                    to={item.path}
                                    style={{
                                        display: "block",
                                        padding: "8px 12px",
                                        color: theme.textSecondary,
                                        textDecoration: "none",
                                        borderRadius: 8,
                                    }}
                                >
                                    {item.name}
                                </Link>
                            ))}
                        </div>
                    )}
                </div>

                <Link to="/all-books" style={linkStyle}>Transcend Books</Link>
                <Link to="/offerings" style={linkStyle}>Our Offerings</Link>
                <Link to="/tracker" style={linkStyle}>Track Your Journey</Link>

            </div>

            {/* RIGHT */}
            <div style={{ display: "flex", gap: 12 }}>
                <a
                    href="https://chat.whatsapp.com/JnUWv2IObeyCT2jW9Wb0lP?mode=gi_t"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                        padding: "8px 16px",
                        borderRadius: 8,
                        border: `1px solid ${theme.border}`,
                        background: "transparent",
                        color: theme.textPrimary,
                        cursor: "pointer",
                        textDecoration: "none",
                        display: "inline-flex",
                        alignItems: "center",
                    }}
                >
                    Join Us
                </a>

                <a
                    href="https://wa.me/919760584433"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                        padding: "8px 16px",
                        borderRadius: 8,
                        border: "none",
                        background: theme.progressFill,
                        color: "#fff",
                        cursor: "pointer",
                        textDecoration: "none",
                        display: "inline-flex",
                        alignItems: "center",
                    }}
                >
                    Mentorship
                </a>
            </div>
        </nav>
    );
};