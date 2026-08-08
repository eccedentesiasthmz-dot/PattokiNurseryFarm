"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { aboutContent } from "@/constants/content";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { useParallax } from "@/hooks/useParallax";
import { useSiteSettings } from "@/components/providers/SiteSettingsProvider";

export function About() {
  const reduceMotion = useReducedMotion();
  const { ref: parallaxRef, y } = useParallax(40);
  const settings = useSiteSettings();
  const aboutTitle = settings.aboutTitle || aboutContent.title;
  const aboutParagraphs = (settings.aboutBody || aboutContent.paragraphs.join("\n\n"))
    .split(/\n\n+/)
    .filter(Boolean);

  return (
    <section id="about" className="section-padding relative overflow-hidden">
      <div className="pointer-events-none absolute -left-32 top-20 size-72 rounded-full bg-secondary/10 blur-3xl" />
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow={aboutContent.eyebrow}
              title={aboutTitle}
              align="left"
            />
            <div className="mt-6 space-y-4 text-muted leading-relaxed">
              {aboutParagraphs.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
            <div className="mt-8 grid grid-cols-3 gap-4">
              {aboutContent.highlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-border bg-white/50 p-4 text-center"
                >
                  <p className="font-heading text-2xl text-primary md:text-3xl">
                    {item.value}
                  </p>
                  <p className="mt-1 text-[11px] uppercase tracking-wider text-muted">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <div ref={parallaxRef} className="relative grid gap-4 sm:grid-cols-2">
            {/* REPLACE: Real nursery environment photos */}
            <Reveal delay={0.1} className="sm:mt-10">
              <motion.div
                style={reduceMotion ? undefined : { y }}
                className="group relative aspect-[4/5] overflow-hidden rounded-3xl shadow-soft"
              >
                <Image
                  src={aboutContent.images[0].src}
                  alt={aboutContent.images[0].alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </motion.div>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="group relative aspect-[4/5] overflow-hidden rounded-3xl shadow-lift">
                <Image
                  src={aboutContent.images[1].src}
                  alt={aboutContent.images[1].alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary/80 to-transparent p-5">
                  <p className="font-heading text-lg text-background">
                    Grown in Pattoki
                  </p>
                  <p className="text-xs text-background/75">
                    Export & landscaping quality
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
