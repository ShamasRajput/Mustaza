import "./globals.css";
import { fontVariables } from "./fonts";
import { SiteChrome } from "@/components/chrome/SiteChrome";
import { baseMetadata, siteViewport } from "@/lib/metadata";

export const metadata = baseMetadata;
export const viewport = siteViewport;

/** Single root layout: the whole site uses the dark "Lamplight" theme. */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fontVariables} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
