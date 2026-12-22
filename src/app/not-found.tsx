import type { Metadata } from "next";
import Link from "next/link";
import { ContactTrigger } from "@/components/contact/ContactTrigger";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="py-24 sm:py-32">
      <div className="container-x max-w-3xl">
        <p className="eyebrow">Error 404</p>
        <h1 className="mt-4 text-5xl sm:text-6xl">This page isn&apos;t on the ledger.</h1>
        <p className="mt-5 text-lg text-muted">
          The link may be old or mistyped. Try our services, or tell us what you were looking for.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link href="/services" className="btn btn-cta btn-primary">See all services</Link>
          <ContactTrigger intent="general" source="404" className="btn btn-cta btn-outline">
            Ask us directly
          </ContactTrigger>
        </div>
      </div>
    </section>
  );
}
