import Image from "next/image";
import type { Media } from "@/content/media";
import { ScreenFrame } from "@/components/visuals/ScreenFrame";

/** Renders a page's header image: framed screenshot or rounded stock photo. */
export function HeroMedia({ media, className = "", eager = false }: { media: Media; className?: string; eager?: boolean }) {
  const sizes = "(min-width: 1024px) 560px, 100vw";
  if (media.kind === "screen") {
    return (
      <ScreenFrame label={media.label ?? "Easy Invoicing"} className={className}>
        <Image src={media.image} alt={media.alt} sizes={sizes} quality={95} placeholder="blur" loading={eager ? "eager" : undefined} className="h-auto w-full" />
      </ScreenFrame>
    );
  }
  if (media.kind === "graphic") {
    // Product mockup on a soft blue light: the image itself is left as is.
    return (
      <figure className={`relative isolate ${className}`}>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-[14%] -inset-y-[22%] -z-10"
          style={{
            background:
              "radial-gradient(45% 45% at 50% 55%, rgba(79,123,255,0.42), transparent 72%), radial-gradient(30% 25% at 70% 20%, rgba(157,182,255,0.22), transparent 70%)",
            filter: "blur(36px)",
          }}
        />
        <Image
          src={media.image}
          alt={media.alt}
          sizes={sizes}
          quality={95}
          placeholder="blur"
          loading={eager ? "eager" : undefined}
          className="h-auto w-full rounded-[14px] shadow-[0_40px_90px_-40px_rgba(31,85,245,0.65)]"
        />
      </figure>
    );
  }
  return (
    <figure className={`relative overflow-hidden rounded-[20px] shadow-[0_40px_90px_-40px_rgba(31,85,245,0.5)] ${className}`}>
      <Image
        src={media.image}
        alt={media.alt}
        sizes={sizes}
        quality={85}
        placeholder="blur"
        loading={eager ? "eager" : undefined}
        className="h-auto w-full"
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
