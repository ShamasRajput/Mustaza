import "./globals.css";
import type { Metadata } from "next";
import Link from "next/link";
import { fontVariables } from "./fonts";
import { site } from "@/content/site";
import { whatsappUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Page not found | Mustaza",
  robots: { index: false },
};

/** Rendered for URLs that match no route (multiple root layouts → no shared layout). */
export default function GlobalNotFound() {
  return (
    <html lang="en" data-theme="light" className={`${fontVariables} antialiased`}>
      <body className="grid min-h-dvh place-items-center bg-bg px-6 text-ink">
        <main className="max-w-xl">
          <p className="eyebrow">Error 404</p>
          <h1 className="mt-4 text-5xl sm:text-6xl">This page isn&apos;t on the ledger.</h1>
          <p className="mt-5 text-lg text-muted">
            The link may be old or mistyped. Head back to the homepage, or message us and we&apos;ll point you to
            the right place.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/" className="btn btn-primary">Go to homepage</Link>
            <a href={whatsappUrl()} className="btn btn-outline" target="_blank" rel="noopener noreferrer">
              WhatsApp {site.phoneDisplay}
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
