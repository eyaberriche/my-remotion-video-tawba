import { loadFont as loadCairo } from "@remotion/google-fonts/Cairo";

const cairo = loadCairo("normal", {
  weights: ["500", "600", "700", "800", "900"],
  subsets: ["arabic", "latin"],
});

export const arabicFontFamily = cairo.fontFamily;
export const waitForFonts = cairo.waitUntilDone;
