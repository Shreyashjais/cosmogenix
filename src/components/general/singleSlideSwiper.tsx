"use client";

import { Swiper } from "swiper/react";
import { Autoplay } from "swiper/modules";
import React from "react";

import "swiper/css";

interface CustomSwiperProps {
  children: React.ReactNode;
}

const SingleSlideSwiper: React.FC<CustomSwiperProps> = ({ children }) => {
  return (
    <Swiper
      className="w-full"
      modules={[Autoplay]}
      loop
      slidesPerView={1}
      autoplay={{
        delay: 3000,
        disableOnInteraction: false,
      }}
    >
      {children}
    </Swiper>
  );
};

export default SingleSlideSwiper;