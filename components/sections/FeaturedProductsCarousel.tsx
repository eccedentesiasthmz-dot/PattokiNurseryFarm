"use client";

import { useReducedMotion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import { ProductCard } from "@/components/shop/ProductCard";

import "swiper/css";
import "swiper/css/navigation";

type Product = {
  id: string;
  name: string;
  slug: string;
  price: number;
  stock: number;
  images: string;
  category?: { name: string } | null;
};

export function FeaturedProductsCarousel({ products }: { products: Product[] }) {
  const reduceMotion = useReducedMotion();
  const canLoop = products.length > 4;

  return (
    <Swiper
      modules={[Autoplay, Navigation]}
      spaceBetween={12}
      slidesPerView={2}
      navigation
      loop={canLoop}
      autoplay={
        !reduceMotion
          ? { delay: 3500, disableOnInteraction: false, pauseOnMouseEnter: true }
          : false
      }
      breakpoints={{
        640: { slidesPerView: 2, spaceBetween: 16 },
        768: { slidesPerView: 3, spaceBetween: 16 },
        1100: { slidesPerView: 4, spaceBetween: 18 },
      }}
      className="featured-plants-swiper !pb-2"
    >
      {products.map((product) => (
        <SwiperSlide key={product.id} className="!h-auto">
          <ProductCard product={product} />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
