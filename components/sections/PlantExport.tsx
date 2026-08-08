"use client";

import Image from "next/image";
import { exportContent } from "@/constants/content";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, RevealItem, RevealStagger } from "@/components/ui/Reveal";
import { FiCheck } from "react-icons/fi";

export function PlantExport() {
  return (
    <section id="export" className="section-padding relative overflow-hidden">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <SectionHeading
              eyebrow={exportContent.eyebrow}
              title={exportContent.title}
              subtitle={exportContent.subtitle}
              align="left"
            />
            <RevealStagger className="mt-8 grid gap-4 sm:grid-cols-2">
              {exportContent.points.map((point) => (
                <RevealItem key={point.title}>
                  <article className="rounded-2xl border border-border bg-white/50 p-5">
                    <div className="mb-3 inline-flex size-8 items-center justify-center rounded-full bg-secondary/15 text-secondary">
                      <FiCheck className="size-4" />
                    </div>
                    <h3 className="font-heading text-lg text-primary">
                      {point.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {point.description}
                    </p>
                  </article>
                </RevealItem>
              ))}
            </RevealStagger>
          </Reveal>

          <Reveal delay={0.1} className="relative">
            {/* REPLACE: Real export / packaging photos */}
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-lift">
              <Image
                src={exportContent.image}
                alt="Healthy nursery plants prepared for quality packing and export"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/50 to-transparent" />
            </div>

            {/* Stylized world map with animated shipment path */}
            <div className="mt-6 overflow-hidden rounded-3xl border border-border bg-primary p-6 text-background">
              <p className="text-xs uppercase tracking-[0.2em] text-accent">
                Shipment Routes
              </p>
              <div className="relative mt-4 h-40">
                <svg
                  viewBox="0 0 400 160"
                  className="h-full w-full"
                  aria-hidden
                >
                  <ellipse
                    cx="200"
                    cy="80"
                    rx="170"
                    ry="60"
                    fill="none"
                    stroke="rgba(248,248,245,0.12)"
                    strokeWidth="1"
                  />
                  <circle cx="210" cy="78" r="5" fill="#D4AF37" />
                  <text
                    x="220"
                    y="72"
                    fill="rgba(248,248,245,0.75)"
                    fontSize="10"
                  >
                    Pattoki
                  </text>
                  <path
                    d="M210 78 C 260 40, 320 50, 350 70"
                    fill="none"
                    stroke="#D4AF37"
                    strokeWidth="1.5"
                    strokeDasharray="6 6"
                    className="animate-dash"
                  />
                  <path
                    d="M210 78 C 150 100, 80 90, 40 60"
                    fill="none"
                    stroke="#3E7C41"
                    strokeWidth="1.5"
                    strokeDasharray="6 6"
                    className="animate-dash-slow"
                  />
                  <circle cx="350" cy="70" r="3.5" fill="#3E7C41" />
                  <circle cx="40" cy="60" r="3.5" fill="#3E7C41" />
                </svg>
              </div>
              <p className="text-sm text-background/65">
                Coordinated logistics support from Punjab to domestic hubs and
                international freight partners.
              </p>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
