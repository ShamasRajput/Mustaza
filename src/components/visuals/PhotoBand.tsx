import Image, { type StaticImageData } from "next/image";

/**
 * Full-bleed section with a photo background, washed into the navy palette
 * so white text stays readable. `align` sets which side the copy sits on;
 * the overlay is darkest behind it.
 */
export function PhotoBand({
  image,
  children,
  align = "left",
  position = "center",
  className = "",
  labelledBy,
}: {
  image: StaticImageData;
  children: React.ReactNode;
  align?: "left" | "center";
  position?: string;
  className?: string;
  labelledBy?: string;
}) {
  const wash =
    align === "center"
      ? "linear-gradient(180deg, rgba(5,11,34,0.78), rgba(5,11,34,0.62) 45%, rgba(5,11,34,0.9))"
      : "linear-gradient(90deg, rgba(5,11,34,0.95) 0%, rgba(5,11,34,0.82) 38%, rgba(5,11,34,0.35) 75%, rgba(5,11,34,0.2) 100%), linear-gradient(180deg, rgba(5,11,34,0.4), transparent 30%, transparent 70%, rgba(5,11,34,0.6))";
  return (
    <section aria-labelledby={labelledBy} className={`relative isolate overflow-hidden ${className}`}>
      <Image
        src={image}
        alt=""
        fill
        sizes="100vw"
        quality={85}
        placeholder="blur"
        className="-z-20 object-cover"
        style={{ objectPosition: position }}
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10" style={{ background: wash }} />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(60%_80%_at_0%_100%,rgba(31,85,245,0.25),transparent_70%)]" />
      {children}
    </section>
  );
}
