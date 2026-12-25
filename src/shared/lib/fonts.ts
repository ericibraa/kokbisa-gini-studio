import { loadFont as loadFredoka } from "@remotion/google-fonts/Fredoka";
import { loadFont as loadJetBrainsMono } from "@remotion/google-fonts/JetBrainsMono";
import { loadFont as loadPlusJakarta } from "@remotion/google-fonts/PlusJakartaSans";

export const { fontFamily: displayFont } = loadFredoka("normal", {
  weights: ["600", "700"],
  subsets: ["latin"],
});

export const { fontFamily: bodyFont } = loadPlusJakarta("normal", {
  weights: ["500", "600", "700", "800"],
  subsets: ["latin"],
});

export const { fontFamily: monoFont } = loadJetBrainsMono("normal", {
  weights: ["700"],
  subsets: ["latin"],
});
