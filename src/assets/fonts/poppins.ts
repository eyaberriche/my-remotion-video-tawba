import { loadFont as loadPoppins } from "@remotion/google-fonts/Poppins";

// Poppins is the primary Latin brand font defined in COLORS.txt.
const poppins = loadPoppins("normal", {
  weights: ["400", "600", "700"],
  subsets: ["latin"],
});

export const poppinsFontFamily = poppins.fontFamily;
export const waitForPoppins = poppins.waitUntilDone;
