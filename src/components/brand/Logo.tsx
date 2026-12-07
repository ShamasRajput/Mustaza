import Link from "next/link";

/**
 * The Mustaza wordmark (dome + M + wave). The source PNG is white on
 * transparent, so it is used as a CSS mask and painted with currentColor:
 * one asset works on paper, navy and dark backgrounds.
 */
export function LogoMark({ className = "", title = "Mustaza" }: { className?: string; title?: string }) {
  return (
    <span
      role="img"
      aria-label={title}
      className={`inline-block aspect-[480/117] bg-current ${className}`}
      style={{
        WebkitMaskImage: "url(/brand/logo-wordmark.png)",
        maskImage: "url(/brand/logo-wordmark.png)",
        WebkitMaskSize: "contain",
        maskSize: "contain",
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
      }}
    />
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`inline-flex items-center text-ink ${className}`} aria-label="Mustaza home">
      <LogoMark className="h-8 sm:h-9" title="Mustaza" />
    </Link>
  );
}

/** The dome-arch outline from the logo, used as a recurring frame motif. */
export const ARCH_PATH =
  "M0 400 V170 C0 110 40 78 95 58 C140 42 170 28 200 0 C230 28 260 42 305 58 C360 78 400 110 400 170 V400 Z";
