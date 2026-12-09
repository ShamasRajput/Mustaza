import Image from "next/image";
import type { Media } from "@/content/media";
import { ScreenFrame } from "@/components/visuals/ScreenFrame";

/** Renders a page's header image: framed screenshot or rounded stock photo. */
export function HeroMedia({ media, className = "", eager = false }: { media: Media; className?: string; eager?: boolean }) {
  const sizes = "(min-width: 1024px) 560px, 100vw";
  if (media.kind === "screen") {
    return (
      <ScreenFrame label={media.label ?? "Easy Invoicing"} className={className}>
        <Image src={media.image} alt={media.alt} sizes={sizes} quality={90} placeholder="blur" loading={eager ? "eager" : undefined} className="h-auto w-full" />
      </ScreenFrame>
    );
  }
  if (media.kind === "graphic") {
    return (
      <figure
        className={`overflow-hidden rounded-[18px] shadow-[0_40px_90px_-40px_rgba(31,85,245,0.55)] ring-1 ring-white/10 ${className}`}
      >
        <Image src={media.image} alt={media.alt} sizes={sizes} quality={90} placeholder="blur" loading={eager ? "eager" : undefined} className="h-auto w-full" />
      </figure>
    );
  }
  return (
    <figure className={`relative overflow-hidden rounded-[20px] shadow-[0_40px_90px_-40px_rgba(31,85,245,0.5)] ${className}`}>
      <Image
        src={media.image}
        alt={media.alt}
        sizes={sizes}
        placeholder="blur"
        loading={eager ? "eager" : undefined}
        className="aspect-[4/3] h-auto w-full object-cover"
      />
      {/* tint the photo into the navy palette */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(5,11,34,0)_45%,rgba(5,11,34,0.55)_100%)] ring-1 ring-inset ring-white/10 [border-radius:inherit]" />
      {media.label && (
        <figcaption className="absolute bottom-4 left-4 rounded-full bg-[#050b22]/70 px-3 py-1 font-mono text-[11px] text-white/85 backdrop-blur">
          {media.label}
        </figcaption>
      )}
    </figure>
  );
}
