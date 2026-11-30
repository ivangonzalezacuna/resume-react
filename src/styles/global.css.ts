import { globalStyle } from "@vanilla-extract/css";
import { themeContract } from "./theme.css";
import { NAV_HEIGHT } from "./layout";

globalStyle("*, *::before, *::after", {
  margin: 0,
  padding: 0,
  boxSizing: "border-box",
});

globalStyle("html", {
  scrollBehavior: "smooth",
  scrollPaddingTop: NAV_HEIGHT,
  fontSize: "16px",
});

globalStyle("html", {
  "@media": {
    "(prefers-reduced-motion: reduce)": {
      scrollBehavior: "auto",
    },
  },
});

globalStyle("body", {
  backgroundColor: themeContract.surface.base,
  backgroundImage: `radial-gradient(ellipse 80% 520px at 50% 0%, ${themeContract.surface.glow}, transparent 70%)`,
  backgroundRepeat: "no-repeat",
  color: themeContract.text.primary,
  fontFamily: themeContract.font.narrative,
  fontWeight: 450,
  lineHeight: 1.6,
  WebkitFontSmoothing: "antialiased",
  MozOsxFontSmoothing: "grayscale",
  overflowX: "hidden",
  msOverflowStyle: "none",
  scrollbarWidth: "none",
});

globalStyle("body::-webkit-scrollbar", {
  display: "none",
});

globalStyle("a", {
  color: "inherit",
  textDecoration: "none",
});

globalStyle(":focus-visible", {
  outline: `2px solid ${themeContract.accent.primary}`,
  outlineOffset: "3px",
  borderRadius: "2px",
});

globalStyle("*, *::before, *::after", {
  "@media": {
    "(prefers-reduced-motion: reduce)": {
      animationDuration: "0.01ms !important",
      animationIterationCount: "1 !important",
      transitionDuration: "0.01ms !important",
      transitionDelay: "0s !important",
    },
  },
});

globalStyle(".skip-nav", {
  position: "absolute",
  left: "-9999px",
  top: "auto",
  width: "1px",
  height: "1px",
  overflow: "hidden",
});

globalStyle(".skip-nav:focus", {
  position: "fixed",
  top: "12px",
  left: "12px",
  width: "auto",
  height: "auto",
  overflow: "visible",
  padding: "8px 16px",
  backgroundColor: themeContract.surface.base,
  color: themeContract.accent.primary,
  border: `1px solid ${themeContract.accent.primary}`,
  borderRadius: "4px",
  fontSize: "14px",
  fontWeight: 500,
  zIndex: 9999,
  outline: "2px solid transparent",
});
