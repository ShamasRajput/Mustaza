"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ContactTrigger } from "@/components/contact/ContactTrigger";
import { mainNav } from "@/content/site";

export function DesktopNavigation() {
  const pathname = usePathname();
  return (
    <nav aria-label="Main" className="hidden lg:block">
      <ul className="flex items-center gap-8 text-[0.95rem] font-medium">
        {mainNav.map((item) => {
          const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`link-underline py-1 transition-colors hover:text-ink ${
                  active ? "text-ink [background-size:100%_1.5px]" : "text-muted"
                }`}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
        <li>
          <ContactTrigger source="nav" className="link-underline py-1 text-muted transition-colors hover:text-ink">
            Contact
          </ContactTrigger>
        </li>
      </ul>
    </nav>
  );
}
