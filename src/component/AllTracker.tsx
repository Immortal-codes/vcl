import { useNavigate } from "react-router-dom";

import {
  Sprout,
  Flame,
  BookOpen,
  Headphones,
  BookMarked,
  Mic,
} from "lucide-react";

export const theme = {
  background: "#ffffffff",       // light orange page bg
  surface: "#ffffff",

  textPrimary: "#9a3412",      // deep orange-brown
  textSecondary: "#6b7280",

  border: "#fed7aa",

  // Cards (status)
  completedBg: "#ecfdf5",
  completedBorder: "#bbf7d0",
  completedText: "#16a34a",

  readingBg: "#fff7ed",
  readingBorder: "#fed7aa",
  readingText: "#ea580c",

  // Category cards (ALL orange toned — consistent UI)
  category1Bg: "#fff7ed",
  category1Border: "#fed7aa",
  category1Text: "#ea580c",

  category2Bg: "#ffedd5",
  category2Border: "#fdba74",
  category2Text: "#f97316",

  category3Bg: "#fff7ed",
  category3Border: "#fed7aa",
  category3Text: "#c2410c",

  // Progress bar
  progressBg: "#e5e7eb",
  progressFill: "#f97316",
};



type Card = {
  title: string;
  path: string;
  bg: string;
  border: string;
  text: string;
    icon: any;
 
};


const cards: Card[] = [
  {
    title: "Neophyte Sadhak",
    path: "/neophyte",
    bg: theme.category1Bg,
    border: theme.category1Border,
    text: theme.category1Text,
     icon: Sprout,
 
  },
  {
    title: "Initiated / Aspiring Initiation",
    path: "/initiated",
    bg: theme.category2Bg,
    border: theme.category2Border,
    text: theme.category2Text,
     icon: Flame,
  },
 {
  title: "Book Reading Tracker",
  path: "/reading",
  bg: theme.category2Bg,
  border: theme.category2Border,
  text: theme.category2Text,
   icon: BookOpen,
},
  {
    title: "Hearing Tracker",
    path: "/hearing",
    bg: theme.category1Bg,
    border: theme.category1Border,
    text: theme.category1Text,
     icon: Headphones,
  },
  {
    title: "Book Distribution Tracker",
    path: "/distribution",
    bg: theme.category2Bg,
    border: theme.category2Border,
    text: theme.category2Text,
    icon: BookMarked,
  },
  {
    title: "Preacher Tracker",
    path: "/preaching",
    bg: theme.category3Bg,
    border: theme.category3Border,
    text: theme.category3Text,
    icon: Mic,
  },
   {
    title: "Chanting Tracker",
    path: "/chantingtracker",
    bg: theme.category3Bg,
    border: theme.category3Border,
    text: theme.category3Text,
    icon: Mic,
  },
  //  {
  //   title: "Time Spend Tracker",
  //   path: "/timespendtracker",
  //   bg: theme.category3Bg,
  //   border: theme.category3Border,
  //   text: theme.category3Text,
  //   icon: Mic,
  // },
];

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div
      className="min-h-screen p-10"
      style={{ background: theme.background }}
    >
      <h1
        className="text-2xl font-semibold mb-8"
        style={{ color: theme.textPrimary }}
      >
        Track Your Spiritual Journey
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" >
        {cards.map((card) => (
          <div
            key={card.title}
            onClick={() => navigate(card.path)}
            className=" cursor-pointer  p-30 rounded-2xl p-6 transition-all duration-300 transform hover:-translate-y-2 hover:scale-[1.03] hover:shadow-2xl"
            style={{
              background: card.bg,
              border: `1px solid ${card.border}`,
            }}
          >
            <h2
              className="text-lg font-medium"
              style={{ color: card.text }}
            >
              {card.title}
            </h2>

            
          </div>
        ))}
      </div>
    </div>
  );
}