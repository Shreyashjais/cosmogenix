"use client";

import { aboutHero, clinicImages } from "@/utils/constant";
import Image from "next/image";
import SingleSlideSwiper from "../general/singleSlideSwiper";
import { SwiperSlide } from "swiper/react";

function AboutHero() {
  return (
    <section>
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <p className="font-header uppercase tracking-[0.3em] text-brand font-semibold">
            {aboutHero.tag}
          </p>
          <h1 className="font-serif text-6xl mt-4 text-[#2d2d2d] leading-tight">
            {aboutHero.title}
          </h1>
          <p className="mt-8 text-[#6e7688] leading-8 max-w-xl">
            {aboutHero.description}
          </p>
        </div>
        <div className="min-w-0 overflow-hidden rounded-2xl">
          <SingleSlideSwiper>
            {clinicImages.map((image, index) => (
              <SwiperSlide key={index}>
                <div className="relative w-full h-[250px] rounded-2xl lg:h-[400px]">
                  <Image
                    src={image}
                    alt={`clinic-${index}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover rounded-2xl"
                    priority={index === 0}
                  />
                </div>
              </SwiperSlide>
            ))}
          </SingleSlideSwiper>
        </div>
      </div>
    </section>
  );
}

export default AboutHero;
