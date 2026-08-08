"use client";

import { processContent } from "@/constants/content";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, RevealItem, RevealStagger } from "@/components/ui/Reveal";

export function Process() {
  return (
    <section id="process" className="section-padding relative overflow-hidden">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={processContent.eyebrow}
            title={processContent.title}
            subtitle={processContent.subtitle}
          />
        </Reveal>

        <div className="relative mt-14">
          <div className="absolute left-4 top-0 hidden h-full w-px bg-gradient-to-b from-accent via-secondary to-transparent md:left-1/2 md:block" />

          <RevealStagger className="space-y-8 md:space-y-12">
            {processContent.steps.map((step, index) => {
              const isLeft = index % 2 === 0;
              return (
                <RevealItem key={step.step}>
                  <div
                    className={`relative grid items-center gap-4 md:grid-cols-2 ${
                      isLeft ? "" : "md:[&>*:first-child]:order-2"
                    }`}
                  >
                    <div
                      className={`rounded-3xl border border-border bg-white/60 p-6 shadow-soft md:p-8 ${
                        isLeft ? "md:mr-10 md:text-right" : "md:ml-10"
                      }`}
                    >
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
                        Step {String(step.step).padStart(2, "0")}
                      </p>
                      <h3 className="mt-2 font-heading text-2xl text-primary">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {step.description}
                      </p>
                    </div>
                    <div className="absolute left-4 top-8 z-10 hidden size-3 -translate-x-1/2 rounded-full bg-accent shadow-[0_0_0_6px_rgba(212,175,55,0.2)] md:left-1/2 md:block" />
                    <div className="hidden md:block" />
                  </div>
                </RevealItem>
              );
            })}
          </RevealStagger>
        </div>
      </Container>
    </section>
  );
}
