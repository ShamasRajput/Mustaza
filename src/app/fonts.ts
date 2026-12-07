import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";

/*
 * One sober, corporate family for the whole site (headings and body), with its
 * matching mono for invoice numbers, labels and other data. next/font self-hosts
 * the files at build time, so no request goes to Google from the visitor.
 */

export const sans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--ff-body",
  display: "swap",
});

export const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--ff-mono",
  display: "swap",
});

/* Headings use the same family; kept as its own variable so it can diverge later. */
export const fontVariables = `${sans.variable} ${mono.variable}`;
