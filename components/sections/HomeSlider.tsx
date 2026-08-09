"use client";

import Link from "next/link";
import { useReducedMotion } from "framer-motion";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Container } from "@/components/ui/Container";
import { SmartImage } from "@/components/ui/SmartImage";
import { useSiteSettings } from "@/components/providers/SiteSettingsProvider";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export function HomeSlider() {
  const reduceMotion = useReducedMotion();
  const { homeSlides } = useSiteSettings();
  const slides = homeSlides.filter((s) => s.enabled && s.image.trim());

  if (slides.length === 0) return null;

  const multi = slides.length > 1;

  return (
    <section className="bg-background pt-24 pb-4 md:pt-28 md:pb-6">
      <Container>
        <div className="relative overflow-hidden rounded-2xl border border-border bg-primary/5 shadow-soft md:rounded-3xl">
          <Swiper
            key={slides.map((s) => s.id).join("-")}
            modules={[Autoplay, Navigation, Pagination]}
            slidesPerView={1}
            spaceBetween={0}
            // loop breaks with only 2 slides — rewind keeps autoplay cycling
            rewind={multi}
            speed={900}
            watchOverflow
            navigation={
              multi
                ? {
                    prevEl: ".home-slider-prev",
                    nextEl: ".home-slider-next",
                  }
                : false
            }
            pagination={multi ? { clickable: true } : false}
            autoplay={
              !reduceMotion && multi
                ? {
                    delay: 4000,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,
                  }
                : false
            }
            className="home-promo-swiper aspect-[16/9] w-full sm:aspect-[21/9] md:aspect-[2.4/1]"
          >
            {slides.map((slide, index) => {
              const inner = (
                <div className="relative h-full min-h-full w-full">
                  <SmartImage
                    src={slide.image}
                    alt={`Promo slide ${index + 1}`}
                    fill
                    priority={index === 0}
                    className="object-cover"
                    sizes="(max-width:1024px) 100vw, 1100px"
                  />
                </div>
              );

              return (
                <SwiperSlide key={slide.id} className="!h-full">
                  {slide.link ? (
                    <Link href={slide.link} className="block h-full w-full">
                      {inner}
                    </Link>
                  ) : (
                    inner
                  )}
                </SwiperSlide>
              );
            })}
          </Swiper>

          {multi ? (
            <>
              <button
                type="button"
                className="home-slider-prev absolute left-2 top-1/2 z-10 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-primary/70 text-background shadow-soft backdrop-blur-sm transition hover:bg-primary md:left-4 md:size-11"
                aria-label="Previous slide"
              >
                <FiChevronLeft className="size-5" />
              </button>
              <button
                type="button"
                className="home-slider-next absolute right-2 top-1/2 z-10 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-primary/70 text-background shadow-soft backdrop-blur-sm transition hover:bg-primary md:right-4 md:size-11"
                aria-label="Next slide"
              >
                <FiChevronRight className="size-5" />
              </button>
            </>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
