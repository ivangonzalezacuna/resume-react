import { createTheme } from "@vanilla-extract/css";
import { themeContract } from "../theme.css";

export const darkTheme = createTheme(themeContract, {
  surface: {
    base: "#0A0C0D",
    low: "#141819",
    // Reserved — not yet consumed
    mid: "#1D2224",
    high: "#2B3134",
    overlay: "rgba(10,12,13,0.6)",
  },
  accent: {
    primary: "#2FD9F4",
    // reserved exclusively for the logo line start and the favicon — do not use elsewhere
    logoStart: "#8B5CF6",
    teal: "#0D9488",
    primaryAlpha: "rgba(47,217,244,0.08)",
    tealAlpha: "rgba(13,148,136,0.082)",
  },
  text: {
    primary: "#E6EDF3",
    muted: "#A8B5CA",
  },
  border: {
    subtle: "rgba(255,255,255,0.08)",
    dotGrid: "#ffffff05",
    line: "#444748",
    lineAlpha: "rgba(68,71,72,0.3)",
  },
  // Reserved — not yet consumed
  space: {
    xs: "4px",
    sm: "8px",
    md: "16px",
    lg: "24px",
    xl: "48px",
  },
  font: {
    narrative: "'Plus Jakarta Sans Variable', sans-serif",
    technical: "'JetBrains Mono Variable', monospace",
    display: "'Space Grotesk Variable', sans-serif",
  },
});
