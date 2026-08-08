"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { heroContent } from "@/constants/content";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Button } from "@/components/ui/Button";
import { useSiteSettings } from "@/components/providers/SiteSettingsProvider";

const HeroLeaves = dynamic(
  () =>
    import("@/components/sections/HeroLeaves").then((m) => m.HeroLeaves),
  { ssr: false },
);

export function Hero() {
  const reduceMotion = useReducedMotion();
  const settings = useSiteSettings();
  const heading = settings.heroHeading || heroContent.heading;
  const subheading = settings.heroSubheading || heroContent.subheading;
  const backgroundImage = settings.heroImage || heroContent.backgroundImage;

  return (
    <section
      id="home"
      className="relative flex min-h-dvh items-end overflow-hidden pb-16 pt-28 md:items-center md:pb-0 md:pt-20"
    >
      {/* REPLACE: Real Pattoki Nursery Farm hero photo or looping video */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute inset-0"
          initial={reduceMotion ? false : { scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <Image
            src={backgroundImage}
            alt={`${heading} nursery landscape`}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/65 to-primary/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-primary/30" />
      </div>

      <HeroLeaves />

      {/* Soft atmospheric accents */}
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

      <div className="container-premium relative z-10 w-full">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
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
            <Button asChild variant="glass" size="lg" className="text-background border-background/25 hover:text-primary">
              <a href={heroContent.secondaryCta.href}>
                {heroContent.secondaryCta.label}
              </a>
            </Button>
          </div>
        </motion.div>
      </div>

      <motion.div
        aria-hidden
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-background/60 md:flex"
        animate={reduceMotion ? undefined : { y: [0, 8, 0] }}
        transition={{ duration: 2.2, repeat: Infinity }}
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <span className="h-10 w-px bg-gradient-to-b from-accent to-transparent" />
      </motion.div>
    </section>
  );
}
