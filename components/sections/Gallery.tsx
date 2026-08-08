"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { FiX } from "react-icons/fi";
import { galleryContent } from "@/constants/content";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, RevealItem, RevealStagger } from "@/components/ui/Reveal";

export function Gallery() {
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
      if (e.key === "ArrowRight") {
        setActive((prev) =>
          prev === null ? 0 : (prev + 1) % galleryContent.images.length,
        );
      }
      if (e.key === "ArrowLeft") {
        setActive((prev) =>
          prev === null
            ? 0
            : (prev - 1 + galleryContent.images.length) %
              galleryContent.images.length,
        );
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [active]);

  return (
    <section id="gallery" className="section-padding">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={galleryContent.eyebrow}
            title={galleryContent.title}
            subtitle={galleryContent.subtitle}
          />
        </Reveal>

        <RevealStagger className="mt-12 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {galleryContent.images.map((image, index) => (
            <RevealItem key={image.src} className="mb-4 break-inside-avoid">
              <button
                type="button"
                onClick={() => setActive(index)}
                className={`group relative w-full overflow-hidden rounded-3xl shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  index % 3 === 0 ? "aspect-[4/5]" : "aspect-[5/4]"
                }`}
              >
                {/* REPLACE: Real farm gallery photos */}
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-primary/0 transition-colors duration-500 group-hover:bg-primary/35" />
                <span className="absolute inset-x-0 bottom-0 translate-y-full p-4 text-left text-sm text-background transition-transform duration-500 group-hover:translate-y-0">
                  View image
                </span>
              </button>
            </RevealItem>
          ))}
        </RevealStagger>
      </Container>

      {active !== null ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Gallery lightbox"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-primary/90 p-4 backdrop-blur-md"
          onClick={() => setActive(null)}
        >
          <button
            type="button"
            onClick={() => setActive(null)}
            className="absolute right-5 top-5 inline-flex size-11 items-center justify-center rounded-full bg-background/10 text-background transition hover:bg-accent hover:text-primary"
            aria-label="Close lightbox"
          >
            <FiX className="size-5" />
          </button>
          <div
            className="relative h-[70vh] w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={galleryContent.images[active].src}
              alt={galleryContent.images[active].alt}
              fill
              sizes="100vw"
              className="rounded-2xl object-contain"
              priority
            />
          </div>
        </div>
      ) : null}
    </section>
  );
}
