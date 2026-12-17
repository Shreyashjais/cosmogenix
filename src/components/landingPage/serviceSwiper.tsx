"use client";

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

  return (
    <div className="w-full">
      <SectionHeader title={title} />

      <div className="mt-6">
        {!jsEnabled ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {services.map((service, idx) => (
              <ServiceCard
                key={idx}
                service={service}
              />
            ))}
          </div>
        ) : (
          <CustomSwiper>
            {services.map((service, idx) => (
              <SwiperSlide
                key={idx}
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
    </div>
  );
}

export default ServicesSwiperSection;