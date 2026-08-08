"use client";

import Image from "next/image";
import { categoriesContent } from "@/constants/content";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, RevealItem, RevealStagger } from "@/components/ui/Reveal";

export function Categories() {
  return (
    <section id="categories" className="section-padding">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={categoriesContent.eyebrow}
            title={categoriesContent.title}
            subtitle={categoriesContent.subtitle}
          />
        </Reveal>

        <RevealStagger className="mt-12 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {categoriesContent.items.map((category, index) => (
            <RevealItem key={category.id} className="mb-4 break-inside-avoid">
              <article
                className={`group relative overflow-hidden rounded-3xl shadow-soft ${
                  index % 4 === 0 ? "aspect-[4/5]" : "aspect-[5/4]"
                }`}
              >
                {/* REPLACE: Real category photos from the farm */}
                <Image
                  src={category.image}
                  alt={`${category.name} plants at Pattoki Nursery Farm`}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/85 via-primary/20 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95" />
                <div className="absolute inset-x-0 bottom-0 translate-y-2 p-5 transition-transform duration-500 group-hover:translate-y-0">
                  <h3 className="font-heading text-2xl text-background">
                    {category.name}
                  </h3>
                  <p className="mt-1 max-h-0 overflow-hidden text-sm text-background/80 opacity-0 transition-all duration-500 group-hover:max-h-20 group-hover:opacity-100">
                    {category.description}
                  </p>
                </div>
              </article>
            </RevealItem>
          ))}
        </RevealStagger>
      </Container>
    </section>
  );
}
