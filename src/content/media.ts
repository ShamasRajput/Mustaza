import type { StaticImageData } from "next/image";
import excelUploader from "@/assets/screens/excel-uploader.webp";
import bulkReport from "@/assets/screens/bulk-report.webp";
import saleTypes from "@/assets/screens/sale-types.webp";
import quickSearch from "@/assets/screens/quick-search.webp";
import retailCounter from "@/assets/photos/retail-counter.jpg";
import erpInstall from "@/assets/photos/erp-install.jpg";
import developer from "@/assets/photos/developer.jpg";
import factory from "@/assets/photos/factory-karachi.jpg";
import restaurant from "@/assets/photos/restaurant-pos.jpg";
import supportTeam from "@/assets/photos/support-team.jpg";
import training from "@/assets/photos/training.jpg";
import karachi from "@/assets/photos/karachi-night.jpg";
import london from "@/assets/photos/london-night.jpg";
import dubai from "@/assets/photos/dubai.jpg";
import accounting from "@/assets/photos/accounting.jpg";
import easyInvoicing from "@/assets/mockups/easy-invoicing.webp";
import erpnextDashboard from "@/assets/mockups/erpnext-dashboard.webp";
import fbrVsSrb from "@/assets/mockups/fbr-vs-srb.webp";
import fbrInvoice from "@/assets/mockups/fbr-invoice.webp";
import hrPayroll from "@/assets/mockups/hr-payroll.webp";
import srbPos from "@/assets/mockups/srb-pos.webp";
import uaeEInvoicing from "@/assets/mockups/uae-e-invoicing.webp";

/**
 * Header images for inner pages, keyed by path.
 * "screen" = real Easy Invoicing screenshot (test data only), shown in a
 * browser frame. "photo" = licensed stock photo (Unsplash / Pexels licence).
 * "graphic" = product mockup supplied by Mustaza, shown at its own aspect ratio.
 */
export type Media = {
  kind: "screen" | "photo" | "graphic";
  image: StaticImageData;
  alt: string;
  /** Browser-bar label for screens, small caption for photos */
  label?: string;
};

export const screens = { excelUploader, bulkReport, saleTypes, quickSearch };
export const photos = { retailCounter, erpInstall, developer, factory, restaurant, supportTeam, training, karachi, london, dubai, accounting };

export const mockups = { easyInvoicing, erpnextDashboard, fbrVsSrb, fbrInvoice, hrPayroll, srbPos, uaeEInvoicing };

const graphic = (image: StaticImageData, alt: string): Media => ({ kind: "graphic", image, alt });

const photo = (image: StaticImageData, alt: string, label?: string): Media => ({ kind: "photo", image, alt, label });

export const pageMedia: Record<string, Media> = {
  "/fbr-digital-invoicing": graphic(
    fbrInvoice,
    "Sample FBR digital tax invoice with seller and buyer registration numbers, line items, sales tax and the FBR QR code",
  ),
  "/fbr-invoice-api": graphic(
    easyInvoicing,
    "Mustaza Easy Invoicing sales invoice list with customers, amounts and paid or unpaid status",
  ),
  "/services/accounting-billing": graphic(
    easyInvoicing,
    "Mustaza Easy Invoicing sales invoice list with customers, amounts and paid or unpaid status",
  ),
  "/fbr-pos-integration": photo(retailCounter, "Shopkeeper behind the counter of a South Asian retail shop", "Retail counters"),
  "/fbr-srb": graphic(fbrVsSrb, "FBR integrated invoice and SRB integrated POS receipt side by side, each verified and synced"),
  "/services/srb-integration": graphic(srbPos, "Mustaza ERPNext point of sale with checkout cart and an SRB integrated invoice receipt"),
  "/dubai-e-invoicing": graphic(uaeEInvoicing, "UAE e-invoicing overview: Peppol five-corner model and the FTA mandatory rollout timeline"),
  "/services": photo(factory, "Factory worker operating a machine control panel", "Manufacturing to retail"),
  "/services/erp-solutions": graphic(erpnextDashboard, "Mustaza ERPNext accounting dashboard with sales, expenses, quick shortcuts and key reports"),
  "/services/hr-software": graphic(hrPayroll, "Mustaza employee app showing shifts calendar, attendance check-in, tasks and salary slips"),
  "/services/custom-app-development": photo(developer, "Software developer writing code on two monitors", "Built to your workflow"),
  "/about": photo(karachi, "Karachi at night from above", "Karachi · London"),
  "/blog": photo(accounting, "Hands with a calculator over an invoice", "Guides"),
};

/** Photo beside "How we deliver" on each service page, keyed by service slug. */
export const processMedia: Record<string, Media> = {
  "erp-solutions": photo(erpInstall, "Engineer guiding a client through software on his laptop", "Setup at your office"),
  "accounting-billing": photo(retailCounter, "Shopkeeper behind the counter of a South Asian retail shop"),
  "hr-software": photo(accounting, "Hands with a calculator over an invoice"),
  "srb-integration": photo(supportTeam, "Two colleagues with headsets working at a desk"),
  "custom-app-development": photo(training, "Trainer presenting to a small team at laptops"),
};

export type GalleryItem = { image: StaticImageData; title: string; desc: string; alt: string; label: string };

const shots = {
  invoices: {
    image: easyInvoicing,
    title: "Every invoice in one list",
    desc: "Customers, amounts and payment status at a glance.",
    alt: "Easy Invoicing sales invoice list with paid and unpaid status",
    label: "Easy Invoicing · Sales Invoices",
  },
  excel: {
    image: excelUploader,
    title: "Upload invoices from Excel",
    desc: "Drop in an .xlsx or CSV file. A sample format is one click away.",
    alt: "Easy Invoicing Excel and CSV bulk uploader with file dropzone",
    label: "Easy Invoicing · Excel Uploader",
  },
  bulk: {
    image: bulkReport,
    title: "Bulk report and FBR transmission",
    desc: "Filter by date and FBR status, then report in bulk.",
    alt: "Easy Invoicing bulk report screen with date and FBR status filters",
    label: "Easy Invoicing · Bulk Report",
  },
  saleTypes: {
    image: saleTypes,
    title: "FBR sale types ready to use",
    desc: "Standard rate, reduced rate, exempt, 3rd Schedule and more.",
    alt: "List of FBR sale types such as 3rd Schedule goods, exempt goods and goods at standard rate",
    label: "Easy Invoicing · Sale Types",
  },
  search: {
    image: quickSearch,
    title: "Find anything with Ctrl+K",
    desc: "Jump to invoices, items or reports without menus.",
    alt: "Quick search listing FBR invoice, item and UOM screens",
    label: "Quick search",
  },
} satisfies Record<string, GalleryItem>;

/** Screenshot galleries, keyed by page path. */
export const pageGallery: Record<string, GalleryItem[]> = {
  "/services/accounting-billing": [shots.excel, shots.bulk, shots.saleTypes, shots.search],
  "/fbr-digital-invoicing": [shots.invoices, shots.excel, shots.bulk, shots.saleTypes],
  "/fbr-invoice-api": [shots.bulk, shots.saleTypes],
};
