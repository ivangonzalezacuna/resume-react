import { createThemeContract } from "@vanilla-extract/css";

export const themeContract = createThemeContract({
  surface: {
    base: null,
    low: null,
    // Reserved — not yet consumed
    mid: null,
    high: null,
    overlay: null,
    tag: null,
  },
  accent: {
    primary: null,
    logoStart: null,
    primaryAlpha: null,
  },
  text: {
    primary: null,
    muted: null,
  },
  border: {
    subtle: null,
    dotGrid: null,
    line: null,
    lineAlpha: null,
  },
  // Reserved — not yet consumed
  space: {
    xs: null,
    sm: null,
    md: null,
    lg: null,
    xl: null,
  },
  font: {
    narrative: null,
    technical: null,
    display: null,
  },
});
