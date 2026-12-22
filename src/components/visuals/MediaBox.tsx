import Image from "next/image";
import type { Media } from "@/content/media";

const BACKDROP = "radial-gradient(80% 80% at 50% 30%, rgba(61,107,255,0.18), transparent 70%), #081232";

/**
 * The one image box used across the site, always 16:10. Photos fill it;
 * product mockups and screenshots sit inside it whole, never cropped.
 */
export function MediaBox({
  media,
  sizes,
  alt = media.alt,
  eager = false,
  className = "",
  imageClassName = "",
}: {
  media: Media;
  sizes: string;
  alt?: string;
  eager?: boolean;
  className?: string;
  imageClassName?: string;
}) {
  const isPhoto = media.kind === "photo";
  return (
    <span
      className={`relative block aspect-[16/10] w-full overflow-hidden ${className}`}
      style={isPhoto ? undefined : { background: BACKDROP }}
    >
      <span className={`absolute flex items-center justify-center ${isPhoto ? "inset-0" : "inset-[4%]"}`}>
        <Image
          src={media.image}
          alt={alt}
          sizes={sizes}
          quality={isPhoto ? 85 : 95}
          placeholder="blur"
          loading={eager ? "eager" : undefined}
          className={`${isPhoto ? "h-full w-full object-cover" : "h-auto max-h-full w-auto max-w-full rounded-[8px]"} ${imageClassName}`}
        />
      </span>
    </span>
  );
}
