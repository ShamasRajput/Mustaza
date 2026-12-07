import { Suspense } from "react";
import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { ContactTrigger } from "@/components/contact/ContactTrigger";
import { PhoneIcon } from "@/components/icons";
import { mainNav, site } from "@/content/site";
import { telHref } from "@/lib/whatsapp";
import { DesktopNavigation } from "./DesktopNavigation";
import { MobileNavigation } from "./MobileNavigation";

export function Header() {
  return (
    // No backdrop-filter on the header: it would become the containing block of the fixed mobile menu.
    <header className="sticky top-0 z-30 border-b border-line bg-bg/95">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-brand focus:bg-ink focus:px-4 focus:py-2 focus:text-bg"
      >
        Skip to content
      </a>
      <div className="container-x flex h-[4.5rem] items-center justify-between gap-6">
        <Logo />

        <Suspense fallback={<StaticNav />}>
          <DesktopNavigation />
        </Suspense>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={telHref}
            aria-label={`Call ${site.phoneDisplay}`}
            title={`Call ${site.phoneDisplay}`}
            className="call-btn inline-flex h-11 w-11 items-center justify-center rounded-full text-ink transition-colors"
          >
            <PhoneIcon className="h-[18px] w-[18px]" />
          </a>
          <ContactTrigger intent="review" source="header" className="btn btn-primary hidden min-h-[2.75rem] px-5 text-[0.95rem] sm:inline-flex">
            Free FBR review
          </ContactTrigger>
          <Suspense fallback={null}>
            <MobileNavigation />
          </Suspense>
        </div>
      </div>
    </header>
  );
}

function StaticNav() {
  return (
    <nav aria-label="Main" className="hidden lg:block">
      <ul className="flex items-center gap-8 text-[0.95rem] font-medium">
        {mainNav.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className="text-muted">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
