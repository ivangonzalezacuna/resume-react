import { createTheme } from "@vanilla-extract/css";
import { themeContract } from "../theme.css";

// Ink & Denim. Text and accent colors are chosen to reach at least 7:1
// (WCAG AAA for normal text) on the surfaces they appear on:
//   text.primary on surface.base 14.8:1, on surface.low 13.3:1
//   text.muted   on surface.base  9.1:1, on surface.low  8.2:1, on tags 7.5:1
//   accent.primary on surface.base 8.5:1, on surface.low 7.6:1, on hover 7.1:1
// border.line is decorative; every control keeps a text label.
export const darkTheme = createTheme(themeContract, {
  surface: {
    base: "#0C1824",
    low: "#132232",
    // Reserved — not yet consumed
    mid: "#19293B",
    high: "#223348",
    overlay: "rgba(12,24,36,0.6)",
    tag: "rgba(255,255,255,0.03)",
  },
  accent: {
    primary: "#92B5E4",
    // reserved exclusively for the logo line start and the favicon — do not use elsewhere
    logoStart: "#C8B48C",
    primaryAlpha: "rgba(146,181,228,0.1)",
  },
  text: {
    primary: "#ECE9E3",
    muted: "#AEBACA",
  },
  border: {
    subtle: "rgba(255,255,255,0.08)",
    dotGrid: "#ffffff05",
    line: "#29394C",
    lineAlpha: "rgba(41,57,76,0.5)",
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
