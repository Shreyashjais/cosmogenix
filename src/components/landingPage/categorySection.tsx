"use client";

import SectionHeader from "../general/sectionHeader";
import { useJsEnabled } from "@/app/hooks/useJsEnabled";
import { categorydata } from "@/utils/constant";
import CategoryCard from "../categories/categoryCard";
import { SwiperSlide } from "swiper/react";
import dynamic from "next/dynamic";

const CustomSwiper = dynamic(
  () => import("@/components/general/customSwiper"),
  { ssr: false }
);

function CategorySection() {
  const jsEnabled = useJsEnabled();
  return (
    <div className="lg:mx-10 mx-4 ">
      <SectionHeader title="Shop By Category"/>
      <div className="mt-3 lg:mt-6 px-3">
        {!jsEnabled ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
            {categorydata.map((category, idx) => (
              <CategoryCard key={idx} {...category} />
            ))}
          </div>
        ) : (
          <CustomSwiper>
            {categorydata.map((category, idx) => (
              <SwiperSlide key={idx} style={{ width: "350px" }}>
                <CategoryCard {...category} />
              </SwiperSlide>
            ))}
          </CustomSwiper>
        )}
      </div>
    </div>
  );
}

export default CategorySection;
