
"use client";

import React, { useState, useEffect } from "react";
import { Swiper } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { FreeMode } from "swiper/modules";

import "swiper/css";

interface CustomSwiperProps {
  children: React.ReactNode;
  onSwiperReady?: (swiper: SwiperType) => void;
}

const CustomSwiper: React.FC<CustomSwiperProps> = ({
  children,
  onSwiperReady,
}) => {
  const [swiper, setSwiper] = useState<SwiperType | null>(null);

  useEffect(() => {
    if (swiper && onSwiperReady) {
      onSwiperReady(swiper);
    }
  }, [swiper, onSwiperReady]);

  return (
    <div className="w-full">
      <Swiper
        modules={[FreeMode]}
        onSwiper={setSwiper}
        freeMode
        loop
        centeredSlidesBounds
        grabCursor
        slidesPerView={1}
        spaceBetween={12}
        scrollbar={false}
        style={{ padding: "20px 0" }}
        breakpoints={{
          640: {
            slidesPerView: 2,
            spaceBetween: 16,
          },
          768: {
            slidesPerView: 2,
            spaceBetween: 20,
          },
          1024: {
            slidesPerView: 3,
            spaceBetween: 20,
          },
        }}
      >
        {children}
      </Swiper>
    </div>
  );
};

export default CustomSwiper;
