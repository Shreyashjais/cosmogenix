
"use client";

import { useState } from "react";
import Link from "next/link";
import type { Swiper as SwiperType } from "swiper";
import dynamic from "next/dynamic";
import { SwiperSlide } from "swiper/react";

import SectionHeader from "../general/sectionHeader";
import { useJsEnabled } from "@/app/hooks/useJsEnabled";
import ServiceCard from "../services/serviceCard";

const CustomSwiper = dynamic(
  () => import("@/components/general/customSwiper"),
  { ssr: false }
);

export interface Service {
  id: number;
  slug: string;
  title: string;
  image: string;
  shortDescription: string;
  duration: string;
  sessions: string;
  downtime: string;
  category: string[];
}

interface ServicesSwiperSectionProps {
  title: string;
  services: Service[];
}

function ServicesSwiperSection({
  title,
  services,
}: ServicesSwiperSectionProps) {
  const jsEnabled = useJsEnabled();
  const [swiper, setSwiper] = useState<SwiperType | null>(null);

  const navigationButtonClass = `
    flex items-center justify-center
    h-9 w-9 sm:h-11 sm:w-11
    rounded-full
    border border-[#D9C8B9]
    bg-[#FFF9F2]
    text-[#493A30]
    shadow-sm
    cursor-pointer
    transition-all duration-300
    hover:bg-brand hover:text-white hover:border-brand
    active:scale-95
  `;

  return (
    <div className="w-full">

      {/* Header and Navigation */}
      <div className="flex items-center justify-between gap-3 px-2">
        <div className="min-w-0 flex-1">
          <SectionHeader alignLeft title={title} />
        </div>

        {jsEnabled && (
          <div className="flex shrink-0 items-center gap-2">
            {/* Previous */}
            <button
              type="button"
              aria-label="Previous services"
              onClick={() => swiper?.slidePrev()}
              className={navigationButtonClass}
            >
              <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M15 18L9 12L15 6" />
              </svg>
            </button>

            {/* Next */}
            <button
              type="button"
              aria-label="Next services"
              onClick={() => swiper?.slideNext()}
              className={navigationButtonClass}
            >
              <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9 18L15 12L9 6" />
              </svg>
            </button>
          </div>
        )}
      </div>

      {/* Services */}
      <div className="mt-3 lg:mt-6">
        {!jsEnabled ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {services.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
              />
            ))}
          </div>
        ) : (
          <CustomSwiper onSwiperReady={setSwiper}>
            {services.map((service) => (
              <SwiperSlide
                key={service.id}
                style={{
                  width: "380px",
                  height: "auto",
                }}
              >
                <ServiceCard service={service} />
              </SwiperSlide>
            ))}
          </CustomSwiper>
        )}
      </div>

      {/* View All */}
      <div className="flex justify-end mt-4 px-3">
        <Link
          href="/treatments"
          className="
            inline-flex items-center gap-2
            bg-brand text-white
            px-4 py-2
            rounded-lg
            text-xs sm:text-sm font-semibold uppercase
            transition-all duration-200
            hover:shadow-md hover:opacity-90
            active:scale-95
          "
        >
          View All
        </Link>
      </div>
    </div>
  );
}

export default ServicesSwiperSection;
