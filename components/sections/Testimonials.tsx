"use client";

import Image from "next/image";
import { FaStar } from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { testimonialsContent } from "@/constants/content";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

import "swiper/css";
import "swiper/css/pagination";

export function Testimonials() {
  return (
    <section id="testimonials" className="section-padding bg-primary/5">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={testimonialsContent.eyebrow}
            title={testimonialsContent.title}
            subtitle={testimonialsContent.subtitle}
          />
        </Reveal>

        <Reveal delay={0.1} className="mt-12">
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={20}
            slidesPerView={1}
            pagination={{ clickable: true }}
            autoplay={{ delay: 4500, disableOnInteraction: false }}
            breakpoints={{
              768: { slidesPerView: 2 },
              1100: { slidesPerView: 3 },
            }}
            className="!pb-14"
          >
            {testimonialsContent.items.map((item) => (
              <SwiperSlide key={item.name} className="h-auto">
                <article className="glass flex h-full flex-col rounded-3xl p-6 md:p-7">
                  <div className="mb-4 flex gap-1 text-accent">
                    {Array.from({ length: item.rating }).map((_, i) => (
                      <FaStar key={i} className="size-3.5" />
                    ))}
                  </div>
                  <p className="flex-1 text-sm leading-relaxed text-muted md:text-base">
                    “{item.quote}”
                  </p>
                  <div className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                    {/* REPLACE: Real client photos with permission */}
                    <div className="relative size-12 overflow-hidden rounded-full">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="font-heading text-lg text-primary">
                        {item.name}
                      </p>
                      <p className="text-xs text-muted">{item.role}</p>
                    </div>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </Reveal>
      </Container>
    </section>
  );
}
