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
| `/` | Home (landing page) |
| `/landing-dark`, `/landing-light` | Old review URLs, redirect to `/` |
| `/services`, `/services/[slug]` | ERPNext, Easy Invoicing, HR & payroll, SRB, custom software |
| `/fbr-digital-invoicing`, `/fbr-pos-integration`, `/fbr-invoice-api`, `/fbr-srb`, `/dubai-e-invoicing` | Compliance pages (same URLs as the Flutter sitemap) |
| `/about`, `/contact`, `/blog`, `/blog/[slug]` | Company, contact fallback page, guides |
| `/api/enquiry` | Form submission endpoint (POST) |

The whole site uses one dark theme ("Lamplight"), set by the single root layout `src/app/layout.tsx`
and the tokens in `src/app/globals.css`. Every page renders through `SiteChrome`: header, footer, contact modal,
WhatsApp widget and mobile sticky bar.

## Contact form: environment variables

The form posts to `/api/enquiry`, which validates on the server again (`src/lib/enquiry.ts`, also used by the browser),
discards bots (honeypot field plus a minimum fill time), rate-limits to 5 enquiries per IP per 15 minutes, then delivers
through **every** channel configured. The visitor sees success if at least one channel delivered; failures are logged.

| Variable(s) | Delivery |
|---|---|
| `RESEND_API_KEY` (+ optional `ENQUIRY_EMAIL_TO`, `ENQUIRY_EMAIL_FROM`) | **Emails** the enquiry to `mustaza796@gmail.com` (or `ENQUIRY_EMAIL_TO`) via [Resend](https://resend.com), with Reply-To set to the visitor's email. Until a sending domain is verified in Resend, its test sender only delivers to the Resend account's own address, so sign up with mustaza796@gmail.com, or verify mustaza.com and set `ENQUIRY_EMAIL_FROM`. |
| `ERP_URL`, `ERP_API_KEY`, `ERP_API_SECRET` | Creates a **Lead** in ERPNext directly (same fields as the old proxy). |
| `ENQUIRY_FORWARD_URL` | Forwards to the existing proxy, e.g. `https://api.mustaza.com/enquiry` (live; it feeds ERPNext). Used only if the ERP_* trio is not set. |
| `ENQUIRY_TEST_MODE=true` | Only when none of the above is set: logs the enquiry on the server and **does not deliver it**. The success screen says "Test mode". |
| none | Returns 503 with a "please WhatsApp us" message. It never shows a fake success. |

`.env.local` ships with `ENQUIRY_TEST_MODE=true` so local testing doesn't create CRM leads.
See `.env.example`.

**Before going live:** set `RESEND_API_KEY` on the host (and optionally `ENQUIRY_FORWARD_URL` or the ERP_* trio for the CRM) and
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
src/components/landing      dark/DarkLanding.tsx (+ interactive pieces)
src/components/pages        templates for compliance, service and inner pages
src/components/visuals      ConsolePanel, TransmissionLog, SampleQr (all labelled as samples)
src/app/globals.css         theme tokens (Tailwind v4 @theme)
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

## Images

- `src/assets/screens/`: real Easy Invoicing screenshots (test data only). They are cropped to the app, with the pointer and the logged-in user left out.
- `src/assets/photos/`: stock photos under the free Unsplash and Pexels licences (commercial use allowed, no attribution required). Brand marks are removed on `restaurant-pos.jpg`. Photos showing women are not used, at the client's request.
  - Unsplash: APW4dNHPxJs (retail-counter), uZF3nuUiGUk (karachi-night), 44uURXJjoE4 (london-night), DcyL0IoCY0A (dubai)
  - Pexels: 7983551 (erp-install), 36706460 (developer), 39204824 (training-session, mirrored), 12935084 (restaurant-pos), 7688524 (accounting)
- `src/assets/mockups/`: product mockups supplied by Mustaza (Easy Invoicing, ERPNext, FBR vs SRB, FBR invoice, HR & Payroll, SRB POS, UAE e-invoicing), shown at their own aspect ratio (`kind: "graphic"`). Kept as lossless PNG (max 2000 px wide) so the image optimizer compresses them only once; do not convert them to JPEG or WebP.
- `src/assets/screens/one-page-full.webp`: the whole Easy Invoicing invoice page, stitched from 2x screenshot tiles. The home page "One page" showcase scrolls through it.
- Each page's header image, the "How we deliver" photos (`processMedia`) and the screenshot galleries (`pageGallery`) are all set in `src/content/media.ts`.
- Screens are captured at 2x (page scaled to 200% in the browser, captured in tiles and stitched), so they stay sharp on high-DPI displays. The portal screenshots (`excel-uploader`, `bulk-report`) have the user avatar hidden.
