import React from "react";
import { theme } from "./Navbar";
import SrilaPrabhupada from "./SrilaPrabhupada";
import GaudiyaSampradaya from "./GaudiyaSampradaya";
import OurPhilosophy from "./OurPhilosophy";
import VrindavanConsciousLiving from "./VrindavanConsciousLiving";

export default function About() {
  const container: React.CSSProperties = {
    padding: 0,
    background: theme.background,
    minHeight: "100vh",
    boxSizing: "border-box",
    color: theme.textPrimary,
  };

  return (
    <div style={container}>
      {/* Render all about sections in order */}
      <SrilaPrabhupada imageLeft={true} />
      <GaudiyaSampradaya imageLeft={false} />
      <OurPhilosophy imageLeft={true} />
      <VrindavanConsciousLiving imageLeft={false} />
    </div>
  );
}
