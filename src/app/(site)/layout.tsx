import "../globals.css";
import { fontVariables } from "../fonts";
import { SiteChrome } from "@/components/chrome/SiteChrome";
import { baseMetadata, lightViewport } from "@/lib/metadata";

export const metadata = baseMetadata;
export const viewport = lightViewport;

/** Root layout for the light "Ledger" theme: home, /landing-light and all inner pages. */
export default function LightRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light" className={`${fontVariables} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
