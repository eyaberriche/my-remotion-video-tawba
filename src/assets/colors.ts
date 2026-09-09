// AL-TAWBA brand colors from COLORS.txt.
// Keep color values here so every template uses the same visual identity.
export const COLORS = {
  primary: {
    gold: "#D4AF37",
    navy: "#1B3A5C",
    white: "#FFFFFF",
  },
  secondary: {
    teal: "#5CBDBF",
    sand: "#E8D4B8",
    charcoal: "#333333",
  },
  accent: {
    success: "#27AE60",
    warning: "#E67E22",
    error: "#E74C3C",
  },
} as const;

export const BRAND_GRADIENTS = {
  primary: `linear-gradient(90deg, ${COLORS.primary.navy}, ${COLORS.primary.gold})`,
  secondary: `linear-gradient(180deg, ${COLORS.secondary.teal}, ${COLORS.secondary.sand})`,
} as const;
