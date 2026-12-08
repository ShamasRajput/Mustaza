import type { StaticImageData } from "next/image";
import invoiceSubmitted from "@/assets/screens/invoice-submitted.webp";
import invoiceList from "@/assets/screens/invoice-list.webp";
import itemPicker from "@/assets/screens/item-picker.webp";
import excelUploader from "@/assets/screens/excel-uploader.webp";
import bulkReport from "@/assets/screens/bulk-report.webp";
import saleTypes from "@/assets/screens/sale-types.webp";
import quickSearch from "@/assets/screens/quick-search.webp";
import erpnextSalesInvoice from "@/assets/screens/erpnext-sales-invoice.webp";
import retailCounter from "@/assets/photos/retail-counter.jpg";
import checkoutPos from "@/assets/photos/checkout-pos.jpg";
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

/**
 * Header images for inner pages, keyed by path.
 * "screen" = real Easy Invoicing screenshot (test data only), shown in a
 * browser frame. "photo" = licensed stock photo (Unsplash / Pexels licence).
 */
export type Media = {
  kind: "screen" | "photo";
  image: StaticImageData;
  alt: string;
  /** Browser-bar label for screens, small caption for photos */
  label?: string;
};

export const screens = { invoiceSubmitted, invoiceList, itemPicker, excelUploader, bulkReport, saleTypes, quickSearch, erpnextSalesInvoice };
export const photos = { retailCounter, checkoutPos, erpInstall, developer, factory, restaurant, supportTeam, training, karachi, london, dubai, accounting };

const photo = (image: StaticImageData, alt: string, label?: string): Media => ({ kind: "photo", image, alt, label });

export const pageMedia: Record<string, Media> = {
  "/fbr-digital-invoicing": {
    kind: "screen",
    image: invoiceSubmitted,
    alt: "Submitted FBR digital invoice in Easy Invoicing with tax summary and Send to FBR button",
    label: "Easy Invoicing · FBR DI Invoice",
  },
  "/fbr-invoice-api": {
    kind: "screen",
    image: invoiceList,
    alt: "Invoice list in Easy Invoicing showing FBR status Sent Successfully for submitted invoices",
    label: "Easy Invoicing · Invoice list",
  },
  "/services/accounting-billing": {
    kind: "screen",
    image: itemPicker,
    alt: "Easy Invoicing invoice with buyer details auto-filled and the item picker showing HS codes",
    label: "Easy Invoicing · New invoice",
  },
  "/fbr-pos-integration": photo(retailCounter, "Shopkeeper behind the counter of a South Asian retail shop", "Retail counters"),
  "/fbr-srb": photo(restaurant, "Restaurant counter with an ordering screen", "Goods + services"),
  "/services/srb-integration": photo(restaurant, "Restaurant counter with an ordering screen", "Sindh services"),
  "/dubai-e-invoicing": photo(dubai, "Downtown Dubai skyline at blue hour", "UAE e-invoicing"),
  "/services": photo(factory, "Factory worker operating a machine control panel", "Manufacturing to retail"),
  "/services/erp-solutions": photo(erpInstall, "Engineer guiding a client through software on his laptop", "Setup at your office"),
  "/services/hr-software": photo(training, "Trainer presenting to a small team at laptops", "Payroll & HR"),
  "/services/custom-app-development": photo(developer, "Software developer writing code on two monitors", "Built to your workflow"),
  "/about": photo(karachi, "Karachi at night from above", "Karachi · London"),
  "/blog": photo(accounting, "Hands with a calculator over an invoice", "Guides"),
};

/** Photo beside "How we deliver" on each service page, keyed by service slug. */
export const processMedia: Record<string, Media> = {
  "erp-solutions": {
    kind: "screen",
    image: erpnextSalesInvoice,
    alt: "ERPNext sales invoice form with PKR item rates",
    label: "ERPNext · Sales Invoice",
  },
  "accounting-billing": photo(retailCounter, "Shopkeeper behind the counter of a South Asian retail shop"),
  "hr-software": photo(accounting, "Hands with a calculator over an invoice"),
  "srb-integration": photo(supportTeam, "Two colleagues with headsets working at a desk"),
  "custom-app-development": photo(training, "Trainer presenting to a small team at laptops"),
};

export type GalleryItem = { image: StaticImageData; title: string; desc: string; alt: string; label: string };

const shots = {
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
  "/fbr-digital-invoicing": [shots.excel, shots.bulk],
  "/fbr-invoice-api": [shots.bulk, shots.saleTypes],
};
