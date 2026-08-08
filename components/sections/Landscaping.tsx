"use client";

import Image from "next/image";
import { useRef } from "react";
import { landscapingContent } from "@/constants/content";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Landscaping() {
  const scrollerRef = useRef<HTMLDivElement>(null);

  const scrollBy = (dir: -1 | 1) => {
    scrollerRef.current?.scrollBy({
      left: dir * 360,
      behavior: "smooth",
    });
  };

  return (
    <section id="landscaping" className="section-padding overflow-hidden bg-primary">
      <Container>
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow={landscapingContent.eyebrow}
              title={landscapingContent.title}
              subtitle={landscapingContent.subtitle}
              align="left"
              light
              className="max-w-2xl"
            />
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => scrollBy(-1)}
                className="size-11 rounded-full border border-background/20 text-background transition hover:border-accent hover:text-accent"
                aria-label="Scroll portfolio left"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => scrollBy(1)}
                className="size-11 rounded-full border border-background/20 text-background transition hover:border-accent hover:text-accent"
                aria-label="Scroll portfolio right"
              >
                →
              </button>
            </div>
          </div>
        </Reveal>
      </Container>

      <div
        ref={scrollerRef}
        className="mt-10 flex gap-5 overflow-x-auto px-[max(1rem,calc((100%-1200px)/2+1rem))] pb-4 scrollbar-none"
        style={{ scrollbarWidth: "none" }}
      >
        {landscapingContent.projects.map((project) => (
          <article
            key={project.id}
            className="w-[min(85vw,340px)] shrink-0 snap-start overflow-hidden rounded-3xl border border-background/10 bg-background/[0.04]"
          >
            <div className="grid grid-cols-2 gap-px bg-background/10">
              {/* REPLACE: Real before/after project photos */}
              <div className="relative aspect-[4/5]">
                <Image
                  src={project.beforeImage}
                  alt={`${project.title} before landscaping`}
                  fill
                  sizes="170px"
                  className="object-cover"
                />
                <span className="absolute left-3 top-3 rounded-full bg-primary/80 px-2.5 py-1 text-[10px] uppercase tracking-wider text-background">
                  Before
                </span>
              </div>
              <div className="relative aspect-[4/5]">
                <Image
                  src={project.afterImage}
                  alt={`${project.title} after landscaping`}
                  fill
                  sizes="170px"
                  className="object-cover"
                />
                <span className="absolute left-3 top-3 rounded-full bg-accent px-2.5 py-1 text-[10px] uppercase tracking-wider text-primary">
                  After
                </span>
              </div>
            </div>
            <div className="p-5">
              <p className="text-[11px] uppercase tracking-[0.18em] text-accent">
                {project.type} · {project.location}
              </p>
              <h3 className="mt-2 font-heading text-xl text-background">
                {project.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-background/65">
                {project.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
