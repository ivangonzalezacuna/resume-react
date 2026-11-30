import { style, styleVariants } from "@vanilla-extract/css";
import { themeContract } from "../../styles/theme.css";
import { DESKTOP_QUERY, NAV_HEIGHT } from "../../styles/layout";

const navBase = style({
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  height: NAV_HEIGHT,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 100,
  transition: "background-color 0.3s ease, border-color 0.3s ease",
});

export const nav = styleVariants({
  default: [
    navBase,
    {
      backgroundColor: "transparent",
      borderBottom: "1px solid transparent",
    },
  ],
  solid: [
    navBase,
    {
      backgroundColor: themeContract.surface.low,
      backdropFilter: "blur(8px)",
      borderBottom: `1px solid ${themeContract.border.line}`,
    },
  ],
});

export const navInner = style({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  width: "100%",
  maxWidth: "1200px",
  padding: "0 24px",
  "@media": {
    [DESKTOP_QUERY]: {
      padding: "0 48px",
    },
  },
});

export const navLinks = style({
  display: "none",
  gap: "32px",
  "@media": {
    [DESKTOP_QUERY]: {
      display: "flex",
      alignItems: "center",
    },
  },
});

const navItemBase = style({
  textDecoration: "none",
  fontFamily: themeContract.font.narrative,
  fontSize: "14.25px",
  fontWeight: 500,
  transition: "color 0.2s ease",
  cursor: "pointer",
  ":hover": {
    color: themeContract.text.primary,
  },
});

export const navItem = styleVariants({
  default: [navItemBase, { color: themeContract.text.muted }],
  active: [navItemBase, { color: themeContract.accent.primary }],
});

export const socialLinks = style({
  display: "none",
  gap: "16px",
  alignItems: "center",
  "@media": {
    [DESKTOP_QUERY]: {
      display: "flex",
    },
  },
});

export const socialLink = style({
  color: themeContract.text.muted,
  display: "flex",
  alignItems: "center",
  transition: "color 0.2s ease",
  ":hover": {
    color: themeContract.accent.primary,
  },
});

export const hamburgerButton = style({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  background: "none",
  border: "none",
  cursor: "pointer",
  color: themeContract.text.primary,
  // 44px touch target; the negative margin keeps the icon on the content gutter.
  width: "44px",
  height: "44px",
  marginRight: "-11px",
  padding: 0,
  "@media": {
    [DESKTOP_QUERY]: {
      display: "none",
    },
  },
});
