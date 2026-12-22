
"use client";

import { useState } from "react";
import Link from "next/link";
import type { Swiper as SwiperType } from "swiper";
import { useJsEnabled } from "@/app/hooks/useJsEnabled";
import SectionHeader from "../general/sectionHeader";
import ProductCard from "../product/productCard";
import { SwiperSlide } from "swiper/react";
import { Product } from "@/utils/interface";
import dynamic from "next/dynamic";

const CustomSwiper = dynamic(
  () => import("@/components/general/customSwiper"),
  { ssr: false }
);

interface ProductGridSectionProps {
  title: string;
  products: Product[];
}

function ProductGridSection({ title, products }: ProductGridSectionProps) {
  const jsEnabled = useJsEnabled();
  const [swiper, setSwiper] = useState<SwiperType | null>(null);

  const navigationButtonClass = `
    flex items-center justify-center
    h-9 w-9 sm:h-11 sm:w-11
    rounded-full
    border border-[#D9C8B9] cursor-pointer
    bg-[#FFF9F2]
    text-[#493A30]
    shadow-sm
    transition-all duration-300
    hover:bg-brand hover:text-white hover:border-brand
    active:scale-95
  `;

  return (
    <div className="lg:py-10 py-4 max-w-7xl mx-auto p-3 lg:p-6 w-full">
      <div className="flex items-center justify-between gap-3 px-3">
        <div className="min-w-0 flex-1">
          <SectionHeader alignLeft title={title} />
        </div>
        {jsEnabled && (
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              aria-label="Previous products"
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
            <button
              type="button"
              aria-label="Next products"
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
      <div className="mt-3 lg:mt-6 px-3">
        {!jsEnabled ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10 items-stretch">
            {products.map((item, idx) => (
              <ProductCard key={idx} product={item} />
            ))}
          </div>
        ) : (
          <CustomSwiper onSwiperReady={setSwiper}>
            {products.map((item, idx) => (
              <SwiperSlide
                key={idx}
                style={{ width: "350px", height: "auto" }}
              >
                <ProductCard product={item} />
              </SwiperSlide>
            ))}
          </CustomSwiper>
        )}
      </div>
      <div className="flex justify-end px-3 mt-4">
        <Link
          href="/products"
          className="inline-flex items-center gap-2 bg-brand text-white px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold uppercase transition-all duration-200 hover:shadow-md hover:opacity-90 active:scale-95"
        >
          View All
        </Link>
      </div>
    </div>
  );
}

export default ProductGridSection;
