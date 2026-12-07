import "../globals.css";
import { fontVariables } from "../fonts";
import { SiteChrome } from "@/components/chrome/SiteChrome";
import { baseMetadata, darkViewport } from "@/lib/metadata";

export const metadata = baseMetadata;
export const viewport = darkViewport;

/** Root layout for the dark "Lamplight" theme (/landing-dark). Same chrome, different tokens. */
export default function DarkRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" className={`${fontVariables} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
