// Typography tokens from COLORS.txt.
// Templates can use these values instead of repeating font sizes and weights.
export const TYPOGRAPHY = {
  fontFamily: "Poppins, Arial, sans-serif",
  fallbackFontFamily: "Arial, sans-serif",
  weights: {
    regular: 400,
    semiBold: 600,
    bold: 700,
  },
  sizes: {
    h1: 48,
    h2: 36,
    h3: 28,
    h4: 20,
    body: 16,
  },
} as const;
