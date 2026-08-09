"use client";

import Image from "next/image";
import Link from "next/link";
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

        <RevealStagger className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 lg:gap-4">
          {categoriesContent.items.map((category) => (
            <RevealItem key={category.id}>
              <Link
                href={`/shop?category=${category.id}`}
                className="group block overflow-hidden rounded-2xl border border-border bg-background shadow-soft transition duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-lift"
              >
                <article className="relative aspect-square overflow-hidden">
                  {/* REPLACE: Real category photos from the farm */}
                  <Image
                    src={category.image}
                    alt={`${category.name} plants at Pattoki Nursery Farm`}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 16vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/15 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-3">
                    <h3 className="font-heading text-base text-background sm:text-lg">
                      {category.name}
                    </h3>
                    <p className="mt-0.5 line-clamp-1 text-[11px] text-background/75">
                      {category.description}
                    </p>
                  </div>
                </article>
              </Link>
            </RevealItem>
          ))}
        </RevealStagger>
      </Container>
    </section>
  );
}
