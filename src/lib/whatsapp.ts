import { site } from "@/content/site";

/** Official click-to-chat format: https://wa.me/<number>?text=<urlencoded> */
export function whatsappUrl(message: string = site.whatsappDefaultMessage) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function whatsappUrlFor(topic: string) {
  return whatsappUrl(`Hi Mustaza, I would like to talk about ${topic}.`);
}

export const telHref = `tel:${site.phoneE164}`;
export const mailHref = `mailto:${site.email}`;
