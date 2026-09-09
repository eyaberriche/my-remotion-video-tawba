import { COLORS } from "../assets/colors";

// Backwards-compatible names used by the existing templates.
export const BRAND = {
  navy: COLORS.primary.navy,
  navyDeep: "#122a44",
  gold: COLORS.primary.gold,
  goldLight: "#E9CE7C",
  white: COLORS.primary.white,
  sand: COLORS.secondary.sand,
  teal: COLORS.secondary.teal,
  charcoal: COLORS.secondary.charcoal,
} as const;
