import { IBM_Plex_Sans, IBM_Plex_Sans_Arabic, Readex_Pro } from "next/font/google";

const display = Readex_Pro({
  subsets: ["latin", "arabic"],
  variable: "--readex",
});

const latin = IBM_Plex_Sans({
  subsets: ["latin"],
  variable: "--plex",
});

const arabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600"],
  variable: "--plex-arabic",
});

export const fonts = `${display.variable} ${latin.variable} ${arabic.variable}`;
