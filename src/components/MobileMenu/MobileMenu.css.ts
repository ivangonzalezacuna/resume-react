import { style, styleVariants } from "@vanilla-extract/css";
import { themeContract } from "../../styles/theme.css";
import { DESKTOP_QUERY, NAV_HEIGHT } from "../../styles/layout";

const SLIDE = "0.2s";

// Fills the viewport below the header. It is below the navbar in the stacking
// order (99 vs 100), so the header is never covered.
const menuContainerBase = style({
  position: "fixed",
  top: NAV_HEIGHT,
  left: 0,
  right: 0,
  height: `calc(100vh - ${NAV_HEIGHT})`,
  "@supports": {
    "(height: 100dvh)": {
      height: `calc(100dvh - ${NAV_HEIGHT})`,
    },
  },
  zIndex: 99,
  display: "flex",
  flexDirection: "column",
  backgroundColor: themeContract.surface.low,
  // Short or landscape screens: scroll inside the menu, not the page behind it.
  overflowY: "auto",
  overscrollBehavior: "contain",
  padding:
    "8px max(24px, env(safe-area-inset-right)) max(32px, env(safe-area-inset-bottom)) max(24px, env(safe-area-inset-left))",
  "@media": {
    [DESKTOP_QUERY]: {
      display: "none",
    },
  },
});

// The global reduced-motion reset loses to component transitions, so each state
// opts out explicitly. With no transition, visibility flips immediately.
const reducedMotion = {
  "(prefers-reduced-motion: reduce)": { transition: "none" },
};

// Closed uses visibility (delayed until the fade ends) so the menu leaves the
// accessibility tree and tab order as well as the screen.
export const menuContainer = styleVariants({
  open: [
    menuContainerBase,
    {
      opacity: 1,
      transform: "translateY(0)",
      visibility: "visible",
      transition: `opacity ${SLIDE} ease, transform ${SLIDE} ease, visibility 0s`,
      "@media": reducedMotion,
    },
  ],
  closed: [
    menuContainerBase,
    {
      opacity: 0,
      transform: "translateY(-8px)",
      visibility: "hidden",
      pointerEvents: "none",
      transition: `opacity ${SLIDE} ease, transform ${SLIDE} ease, visibility 0s linear ${SLIDE}`,
      "@media": reducedMotion,
    },
  ],
});

export const menuNav = style({
  display: "flex",
  flexDirection: "column",
  gap: 0,
});

const menuItemBase = style({
  textDecoration: "none",
  fontFamily: themeContract.font.narrative,
  fontSize: "18px",
  fontWeight: 500,
  padding: "16px 0",
  borderBottom: `1px solid ${themeContract.border.subtle}`,
  transition: "color 0.2s ease",
  ":hover": {
    color: themeContract.text.primary,
  },
});

export const menuItem = styleVariants({
  active: [menuItemBase, { color: themeContract.accent.primary }],
  inactive: [menuItemBase, { color: themeContract.text.muted }],
});

// Social links are hidden in the mobile header, so the menu carries them.
// On short screens the auto margin collapses and they follow the links.
export const menuFooter = style({
  display: "flex",
  gap: "8px",
  marginTop: "auto",
  paddingTop: "24px",
});

export const menuSocialLink = style({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: "44px",
  height: "44px",
  marginLeft: "-12px",
  color: themeContract.text.muted,
  transition: "color 0.2s ease",
  ":hover": {
    color: themeContract.accent.primary,
  },
  selectors: {
    "&:not(:first-child)": { marginLeft: 0 },
  },
});
