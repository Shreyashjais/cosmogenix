"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

interface ExpoCarouselProps {
  images: string[];
  height?: string;
  autoplay?: boolean;
  delay?: number;
  slidesPerView?: number;
  className?: string;
}

export default function ExpoCarousel({
  images,
  height = "500px",
  autoplay = true,
  delay = 3000,
  slidesPerView = 2.2,
  className = "",
}: ExpoCarouselProps) {
  return (
    <Swiper
      centeredSlides
      loop
      speed={800}
      spaceBetween={30}
      slidesPerView={1.2}
      pagination={{
        clickable: true,
      }}
      autoplay={
        autoplay
          ? {
              delay,
              disableOnInteraction: false,
            }
          : false
      }
      breakpoints={{
        768: {
          slidesPerView: 1.5,
        },
        1024: {
          slidesPerView,
        },
      }}
      modules={[Pagination, Autoplay]}
      className={`expoSwiper ${className}`}
    >
      {images.map((image, index) => (
        <SwiperSlide key={index}>
          <div
            className="relative overflow-hidden rounded-[32px] "
            style={{ height }}
          >
            <Image
              src={image}
              alt={`slide-${index}`}
              fill
              className="object-cover"
            />
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}