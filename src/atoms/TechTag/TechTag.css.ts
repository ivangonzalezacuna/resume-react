import { style } from "@vanilla-extract/css";
import { themeContract } from "../../styles/theme.css";

export const techTagStyle = style({
  display: "inline-flex",
  alignItems: "center",
  padding: "3px 8px",
  background: themeContract.surface.tag,
  border: `1px solid ${themeContract.border.line}`,
  borderRadius: "2px",
  fontFamily: themeContract.font.technical,
  fontSize: "12.5px",
  color: themeContract.text.muted,
  lineHeight: 1.4,
});
