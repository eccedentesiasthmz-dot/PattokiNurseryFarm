"use client";

import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";
import { heroContent } from "@/constants/content";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Button } from "@/components/ui/Button";
import { SmartImage } from "@/components/ui/SmartImage";
import { useSiteSettings } from "@/components/providers/SiteSettingsProvider";
import type { HeroSlide } from "@/lib/cms-types";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";

const HeroLeaves = dynamic(
  () =>
    import("@/components/sections/HeroLeaves").then((m) => m.HeroLeaves),
  { ssr: false },
);

function resolveSlides(
  slides: HeroSlide[],
  fallbackHeading: string,
  fallbackSubheading: string,
): HeroSlide[] {
  const enabled = slides.filter((s) => s.enabled);
  if (enabled.length > 0) return enabled;
  return [
    {
      id: "fallback",
      image: "",
      heading: fallbackHeading,
      subheading: fallbackSubheading,
      enabled: true,
    },
  ];
}

export function Hero() {
  const reduceMotion = useReducedMotion();
  const settings = useSiteSettings();
  const fallbackHeading = settings.heroHeading || heroContent.heading;
  const fallbackSubheading =
    settings.heroSubheading || heroContent.subheading;
  const slides = resolveSlides(
    settings.heroSlides,
    fallbackHeading,
    fallbackSubheading,
  );

  return (
    <section
      id="home"
      className="relative min-h-dvh overflow-hidden bg-primary"
    >
      <Swiper
        modules={[Autoplay, EffectFade, Pagination]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        speed={900}
        loop={slides.length > 1}
        allowTouchMove={slides.length > 1}
        pagination={slides.length > 1 ? { clickable: true } : false}
        autoplay={
          !reduceMotion && slides.length > 1
            ? { delay: 5000, disableOnInteraction: false }
            : false
        }
        className="hero-swiper h-dvh min-h-[560px] w-full !pb-0"
      >
        {slides.map((slide, index) => {
          const heading = slide.heading.trim() || fallbackHeading;
          const subheading = slide.subheading.trim() || fallbackSubheading;
          const hasImage = Boolean(slide.image.trim());

          return (
            <SwiperSlide key={slide.id} className="!h-auto min-h-dvh">
              <div className="relative flex min-h-dvh items-end overflow-hidden pb-16 pt-28 md:items-center md:pb-0 md:pt-20">
                <div className="absolute inset-0">
                  {hasImage ? (
                    <SmartImage
                      src={slide.image}
                      alt={`${heading} nursery landscape`}
                      fill
                      priority={index === 0}
                      sizes="100vw"
                      className="object-cover"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-soft to-secondary" />
                  )}
                  {/* Lighter overlays so the uploaded photo stays visible */}
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/75 via-primary/40 to-primary/20" />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/55 via-transparent to-primary/15" />
                </div>

                <div className="container-premium relative z-10 w-full">
                  <motion.div
                    initial={reduceMotion ? false : { opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.9,
                      ease: [0.22, 1, 0.36, 1],
                      delay: 0.15,
                    }}
                    className="max-w-3xl"
                  >
                    <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-accent">
                      Pattoki · Punjab · Pakistan
                    </p>
                    <h1 className="font-heading text-5xl leading-[1.05] text-background sm:text-6xl md:text-7xl lg:text-8xl">
                      {heading}
                    </h1>
                    <p className="mt-6 max-w-xl text-base leading-relaxed text-background/85 md:text-lg">
                      {subheading}
                    </p>
                    <div className="mt-9 flex flex-wrap gap-4">
                      <MagneticButton asChild variant="accent" size="lg">
                        <a href={heroContent.primaryCta.href}>
                          {heroContent.primaryCta.label}
                        </a>
                      </MagneticButton>
                      <Button
                        asChild
                        variant="glass"
                        size="lg"
                        className="border-background/25 text-background hover:text-primary"
                      >
                        <a href={heroContent.secondaryCta.href}>
                          {heroContent.secondaryCta.label}
                        </a>
                      </Button>
                    </div>
                  </motion.div>
                </div>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>

      <div className="pointer-events-none absolute inset-0 z-[1]">
        <HeroLeaves />
        {!reduceMotion ? (
          <>
            <motion.span
              aria-hidden
              className="absolute left-[12%] top-[28%] size-16 rounded-full bg-secondary/20 blur-2xl"
              animate={{ y: [0, -18, 0], opacity: [0.35, 0.6, 0.35] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.span
              aria-hidden
              className="absolute right-[18%] top-[40%] size-24 rounded-full bg-accent/15 blur-3xl"
              animate={{ y: [0, 22, 0], opacity: [0.25, 0.5, 0.25] }}
              transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            />
          </>
        ) : null}
      </div>

      <motion.div
        aria-hidden
        className="pointer-events-none absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-background/60 md:flex"
        animate={reduceMotion ? undefined : { y: [0, 8, 0] }}
        transition={{ duration: 2.2, repeat: Infinity }}
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <span className="h-10 w-px bg-gradient-to-b from-accent to-transparent" />
      </motion.div>
    </section>
  );
}
