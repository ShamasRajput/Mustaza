import { LightLanding } from "@/components/landing/light/LightLanding";
import { pageMetadata } from "@/lib/metadata";

// Light variant of the home page. Canonical points at "/" to avoid duplicate content.
export const metadata = pageMetadata({
  title: "FBR Digital Invoicing, ERP & Billing Software | Mustaza",
  description:
    "Mustaza builds accounting, billing, ERP and HR software and connects every invoice to FBR and SRB. Free 30-day trial.",
  path: "/landing-light",
  canonical: "/",
  absoluteTitle: true,
});

export default function LandingLightPage() {
  return <LightLanding />;
}
