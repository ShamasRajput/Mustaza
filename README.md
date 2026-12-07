# Mustaza — Next.js website

Lead-generation rebuild of the Mustaza Flutter site (`D:\Mustaza-FBR-Website-Flutter`).
All services, copy, contact details, offices and the logo come from that project.
Type is IBM Plex Sans + IBM Plex Mono (self-hosted at build time by `next/font/google`).
No testimonials, client names, statistics or certifications were invented.

## Run it

```bash
npm install
npm run dev          # http://localhost:3000 (development)
npm run build && npm start   # production build
```

## Routes

| Route | What it is |
|---|---|
| `/` | Home: dark landing ("Lamplight") |
| `/landing-light` | Light landing ("Ledger"), canonical → `/` |
| `/landing-dark` | Redirects to `/` |
| `/services`, `/services/[slug]` | ERPNext, Easy Invoicing, HR & payroll, SRB, custom software |
| `/fbr-digital-invoicing`, `/fbr-pos-integration`, `/fbr-invoice-api`, `/fbr-srb`, `/dubai-e-invoicing` | Compliance pages (same URLs as the Flutter sitemap) |
| `/about`, `/contact`, `/blog`, `/blog/[slug]` | Company, contact fallback page, guides |
| `/api/enquiry` | Form submission endpoint (POST) |

Light and dark are two **root layouts** (`src/app/(site)` and `src/app/(dark)`), each setting
`data-theme` on `<html>`. Both render the same `SiteChrome`, so header, footer, contact modal,
WhatsApp widget and mobile sticky bar are shared. Moving between the two themes does a full page load (by design).

## Contact form: environment variables

The form posts to `/api/enquiry`, which validates on the server again (`src/lib/enquiry.ts`, also used by the browser),
discards bots (honeypot field plus a minimum fill time), rate-limits to 5 enquiries per IP per 15 minutes, then delivers
using the **first** option configured:

| Variable(s) | Delivery |
|---|---|
| `ERP_URL`, `ERP_API_KEY`, `ERP_API_SECRET` | Creates a **Lead** in ERPNext directly (same fields as the old proxy). |
| `ENQUIRY_FORWARD_URL` | Forwards to the existing proxy, e.g. `https://api.mustaza.com/enquiry` (live; it feeds ERPNext). |
| `ENQUIRY_TEST_MODE=true` | Logs the enquiry on the server and **does not deliver it**. The success screen says "Test mode". |
| none | Returns 503 with a "please WhatsApp us" message. It never shows a fake success. |

`.env.local` ships with `ENQUIRY_TEST_MODE=true` so local testing doesn't create CRM leads.
See `.env.example`.

**Before going live:** set `ENQUIRY_FORWARD_URL=https://api.mustaza.com/enquiry` (or the ERP_* trio) on the host and
remove `ENQUIRY_TEST_MODE`. If you use the proxy, note that it rate-limits by IP; this app forwards the visitor IP
in `X-Forwarded-For`, but check the proxy's `trust proxy` setting so visitors aren't all counted as the
Next.js server's IP. The in-memory rate limiter here is per server instance; use a shared store (e.g. Redis) if you run several.

## WhatsApp

Number and default message are in `src/content/site.ts` (`whatsappNumber: 923256068305`, from the Flutter site).
Links use the official `https://wa.me/<number>?text=` format.

## Where things live

```
src/content/site.ts         all business content (single source of truth)
src/lib/enquiry.ts          shared validation; src/lib/whatsapp.ts link helpers
src/app/api/enquiry         submission route
src/components/chrome       Header, Desktop/MobileNavigation, Footer, WhatsAppWidget, MobileStickyCTA
src/components/contact      ContactModalProvider (global state), ContactModal, ContactForm, ContactTrigger
src/components/landing      light/LightLanding.tsx, dark/DarkLanding.tsx (+ interactive pieces)
src/components/pages        templates for compliance, service and inner pages
src/components/visuals      ReceiptDemo, TransmissionLog, ArchWindow, SampleQr (all labelled as samples)
src/app/globals.css         theme tokens for both themes (Tailwind v4 @theme)
```

Any button that should open the form is `<ContactTrigger intent=… service=… source=…>`. It works from Server
Components, and `source` records which CTA opened the form (it's included in ERPNext lead notes when ERP_* is used).

## Not carried over / still needed

- **Analytics:** the Flutter `web/index.html` loads Google Tag Manager and an OpenAI/ChatGPT pixel. Add these
  (e.g. with `next/script`) once the client confirms the IDs and a cookie/consent approach.
- **Photography:** there were no real photos in the project, so visuals are product illustrations instead of stock images.
  Real office/team photos would strengthen the About and trust sections.
- **Testimonials/logos:** intentionally absent (the About page says logos aren't published without consent).
  Add them only with client permission.
- The sample receipt uses an illustrative 18% sales tax; it's labelled "sample, not a real IRN".
