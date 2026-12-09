import Image from "next/image";
import type { GalleryItem } from "@/content/media";
import { ScreenFrame } from "@/components/visuals/ScreenFrame";
import { SectionTitle } from "./PageParts";

/** Grid of real product screenshots, each in a browser frame with a caption. */
export function ScreenGallery({ eyebrow, title, items }: { eyebrow: string; title: string; items: GalleryItem[] }) {
  return (
    <section aria-label={title} className="border-t border-line py-20 sm:py-24">
      <div className="container-x">
        <SectionTitle eyebrow={eyebrow} title={title} />
        <ul className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-2">
          {items.map((item, i) => (
            <li key={item.title} data-reveal="" style={{ "--reveal-delay": `${(i % 2) * 90}ms` } as React.CSSProperties}>
              <ScreenFrame label={item.label}>
                <div className="aspect-[16/10] overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    quality={90}
                    placeholder="blur"
                    className="h-full w-full object-cover object-left-top"
                  />
                </div>
              </ScreenFrame>
              <h3 className="mt-5 text-xl text-ink">{item.title}</h3>
              <p className="mt-1 text-muted">{item.desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
