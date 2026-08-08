"use client";

import { FiCheckCircle } from "react-icons/fi";
import { whyChooseContent } from "@/constants/content";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, RevealItem, RevealStagger } from "@/components/ui/Reveal";

export function WhyChooseUs() {
  return (
    <section id="why-us" className="section-padding relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(62,124,65,0.08),transparent_55%)]" />
      <Container className="relative">
        <Reveal>
          <SectionHeading
            eyebrow={whyChooseContent.eyebrow}
            title={whyChooseContent.title}
            subtitle={whyChooseContent.subtitle}
          />
        </Reveal>

        <RevealStagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {whyChooseContent.items.map((item, index) => (
            <RevealItem key={item.title}>
              <article className="glass group h-full rounded-3xl p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-lift">
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-heading text-3xl text-accent/70">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <FiCheckCircle className="size-5 text-secondary transition-transform duration-500 group-hover:scale-110" />
                </div>
                <h3 className="font-heading text-xl text-primary">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </article>
            </RevealItem>
          ))}
        </RevealStagger>
      </Container>
    </section>
  );
}
