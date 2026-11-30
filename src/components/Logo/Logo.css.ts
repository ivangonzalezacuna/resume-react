import { style } from "@vanilla-extract/css";
import { themeContract } from "../../styles/theme.css";

// Name in wide capitals over one hairline: violet start, cyan end.
// The line takes its width from the name, so it scales with it.
const LINE = "1px";
const END = "3px";

export const logoAnchorStyle = style({
  textDecoration: "none",
  cursor: "pointer",
  display: "inline-flex",
  flexDirection: "column",
  gap: "6px",
});

export const logoNameStyle = style({
  fontFamily: themeContract.font.display,
  fontSize: "13px",
  fontWeight: 500,
  lineHeight: 1,
  letterSpacing: "0.3em",
  marginRight: "-0.3em",
  color: themeContract.text.primary,
  whiteSpace: "nowrap",
  "@media": {
    "(max-width: 360px)": {
      letterSpacing: "0.26em",
      marginRight: "-0.26em",
    },
  },
});

export const logoLineStyle = style({
  position: "relative",
  height: LINE,
  backgroundColor: themeContract.border.line,
  "::before": {
    content: '""',
    position: "absolute",
    left: 0,
    top: 0,
    width: "16%",
    height: LINE,
    backgroundColor: themeContract.accent.logoStart,
  },
  "::after": {
    content: '""',
    position: "absolute",
    right: 0,
    top: `-${LINE}`,
    width: END,
    height: END,
    backgroundColor: themeContract.accent.primary,
  },
});
