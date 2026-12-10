import { ContactModalProvider } from "@/components/contact/ContactModalProvider";
import { ContactModal } from "@/components/contact/ContactModal";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { WhatsAppWidget } from "./WhatsAppWidget";
import { MobileStickyCTA } from "./MobileStickyCTA";
import { OrganizationJsonLd, WebSiteJsonLd } from "@/components/seo/JsonLd";
import { RevealObserver } from "@/components/ui/RevealObserver";
import { ScrollToTop } from "@/components/ui/ScrollToTop";

/**
 * Everything global: header, footer, the one contact modal, the WhatsApp
 * widget and the mobile sticky bar. Both root layouts render this, so the
 * light and dark routes share identical conversion infrastructure.
 */
export function SiteChrome({ children }: { children: React.ReactNode }) {
  return (
    <ContactModalProvider>
      <Header />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
      <WhatsAppWidget />
      <MobileStickyCTA />
      <ContactModal />
      <OrganizationJsonLd />
      <WebSiteJsonLd />
      <RevealObserver />
      <ScrollToTop />
    </ContactModalProvider>
  );
}
