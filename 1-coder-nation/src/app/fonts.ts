import { IBM_Plex_Sans_Arabic, JetBrains_Mono, Space_Grotesk } from "next/font/google";

// Arabic primary & headings: geometric Arabic from Nation Coder Brand Identity v1.0.
const plex = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-plex-ar",
  display: "swap",
});

// Latin display: pairs with IBM Plex Sans Arabic for English brand marks and numbers.
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

// Code / technical labels.
const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jb-mono",
  display: "swap",
});

/** One class string for <html>: the public site and the admin panel share the same type system. */
export const fontVariables = `${plex.variable} ${spaceGrotesk.variable} ${mono.variable}`;
