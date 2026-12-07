import { DarkLanding } from "@/components/landing/dark/DarkLanding";
import { pageMetadata } from "@/lib/metadata";

// Home page: the dark landing. The light variant is kept at /landing-light.
export const metadata = pageMetadata({
  title: "FBR Digital Invoicing, ERP & Billing Software | Mustaza",
  description:
    "FBR, SRB and UAE FTA e-invoicing with ERPNext, Easy Invoicing and HR software. Free 30-day trial. Set up and supported by Mustaza engineers in Karachi and London.",
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  return <DarkLanding />;
}
