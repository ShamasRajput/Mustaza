import Link from "next/link";
import { LogoMark } from "@/components/brand/Logo";
import { services, site } from "@/content/site";
import { mailHref, telHref, whatsappUrl } from "@/lib/whatsapp";

const compliance = [
  { label: "FBR digital invoicing", href: "/fbr-digital-invoicing" },
  { label: "FBR POS integration", href: "/fbr-pos-integration" },
  { label: "FBR invoice API", href: "/fbr-invoice-api" },
  { label: "FBR vs SRB", href: "/fbr-srb" },
  { label: "UAE e-invoicing", href: "/dubai-e-invoicing" },
];

const company = [
  { label: "About Mustaza", href: "/about" },
  { label: "Guides", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  return (
    <footer className="bg-navy text-on-navy" data-footer="">
      <div className="container-x pb-8 pt-14">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <LogoMark className="h-10 text-on-navy" />
            <p className="mt-5 max-w-xs text-on-navy-muted">{site.tagline}</p>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
            <FooterCol title="Software">
              {services
                .filter((s) => s.slug !== "dubai-e-invoicing")
                .map((s) => (
                  <FooterLink key={s.slug} href={s.href}>
                    {s.name}
                  </FooterLink>
                ))}
            </FooterCol>
            <FooterCol title="Compliance">
              {compliance.map((l) => (
                <FooterLink key={l.href} href={l.href}>
                  {l.label}
                </FooterLink>
              ))}
            </FooterCol>
            <FooterCol title="Company">
              {company.map((l) => (
                <FooterLink key={l.href} href={l.href}>
                  {l.label}
                </FooterLink>
              ))}
            </FooterCol>
            <FooterCol title="Reach us">
              <li>
                <a href={telHref} className="hover:text-white">{site.phoneDisplay}</a>
              </li>
              <li>
                <a href={mailHref} className="break-all hover:text-white">{site.email}</a>
              </li>
              <li>
                <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="hover:text-white">WhatsApp</a>
              </li>
              <li className="text-on-navy-muted">Karachi · London</li>
            </FooterCol>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-on-navy-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {site.legalName}. Software and integration services; for your tax liability, check official FBR/SRB
            notifications or your tax adviser.
          </p>
          <ul className="flex gap-5">
            <li><a href={site.social.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white">LinkedIn</a></li>
            <li><a href={site.social.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-white">Instagram</a></li>
            <li><a href={site.social.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-white">Facebook</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-sm font-semibold tracking-normal text-on-navy-muted">{title}</h2>
      <ul className="mt-4 space-y-2.5 text-[0.95rem]">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="transition-colors hover:text-white">
        {children}
      </Link>
    </li>
  );
}
