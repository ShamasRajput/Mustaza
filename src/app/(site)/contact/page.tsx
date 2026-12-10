import { ContactForm } from "@/components/contact/ContactForm";
import { Breadcrumbs } from "@/components/pages/PageParts";
import { PhoneIcon, WhatsAppIcon } from "@/components/icons";
import { offices, site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { mailHref, telHref, whatsappUrl } from "@/lib/whatsapp";

export const metadata = pageMetadata({
  title: "Contact Mustaza: Karachi and London",
  description:
    "Call or WhatsApp 0325-6068305, email mustaza796@gmail.com, or send an enquiry. We reply within one working day and can usually start your free trial the same day.",
  path: "/contact",
});

/**
 * Direct-link / no-JS fallback for the contact modal. Uses the same
 * ContactForm component, so there is still only one form implementation.
 */
export default function ContactPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="container-x">
        <Breadcrumbs items={[{ label: "Contact" }]} />
        <div className="mt-10 grid gap-14 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="eyebrow">Get in touch</p>
            <h1 className="mt-4 text-4xl sm:text-6xl">Tell us what you&apos;re looking for</h1>
            <p className="mt-6 text-lg text-muted">
              Call or WhatsApp us on {site.phoneDisplay}, email {site.email}, or send the form. We reply{" "}
              {site.responseTime} and can usually get you started on a 30-day free trial the same day.
            </p>

            <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-wa">
                <WhatsAppIcon className="h-5 w-5" /> WhatsApp us
              </a>
              <a href={telHref} className="btn btn-outline">
                <PhoneIcon className="h-5 w-5" /> {site.phoneDisplay}
              </a>
            </div>
            <a href={mailHref} className="link-underline mt-5 inline-block font-semibold">
              {site.email}
            </a>

            <dl className="mt-12 grid gap-8 border-t border-line pt-8 sm:grid-cols-2">
              {offices.map((o) => (
                <div key={o.city}>
                  <dt className="font-display text-2xl font-bold">{o.city}</dt>
                  <dd className="mt-2 text-muted">{o.address}</dd>
                  <dd className="text-muted">{o.country}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="border border-line bg-surface p-6 sm:p-10">
            <h2 className="text-2xl sm:text-3xl">Send us an enquiry</h2>
            <p className="mt-2 text-muted">Only your name and number are required.</p>
            <div className="mt-8">
              <ContactForm source="page:/contact" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
