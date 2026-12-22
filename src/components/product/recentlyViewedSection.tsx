
"use client";

import { useState } from "react";
import type { Swiper as SwiperType } from "swiper";
import { SwiperSlide } from "swiper/react";
import dynamic from "next/dynamic";

import { useJsEnabled } from "@/app/hooks/useJsEnabled";
import SectionHeader from "../general/sectionHeader";
import ProductCard from "../product/productCard";
import { useRecentlyViewedStore } from "@/store/recentlyViewedStore";

const CustomSwiper = dynamic(
  () => import("@/components/general/customSwiper"),
  { ssr: false }
);

function RecentlyViewedProducts() {
  const jsEnabled = useJsEnabled();

  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [canSwipe, setCanSwipe] = useState(false);

  const products = useRecentlyViewedStore(
    (state) => state.recentlyViewed
  );

  if (products.length === 0) return null;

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
console.log(
  "Recently viewed products:",
  products.map((product) => ({
    title: product.title,
    small_description: product.small_description,
    description: product.description,
  }))
);
  return (
    <div className="lg:py-10 py-4 max-w-7xl mx-auto p-3 lg:p-6 w-full">
      {/* Section Header */}
      <div className="flex items-center justify-between gap-3 px-3">
        <div className="min-w-0 flex-1">
          <SectionHeader
            alignLeft
            title="Recently Viewed"
          />
        </div>

        {/* Navigation Buttons */}
        {jsEnabled && canSwipe && (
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

      {/* Products */}
      <div className="mt-3 lg:mt-6 px-3">
        {!jsEnabled ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10 items-stretch">
            {products.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
              />
            ))}
          </div>
        ) : (
          <CustomSwiper
            onSwiperReady={setSwiper}
            onSwipeAvailabilityChange={setCanSwipe}
          >
            {products.map((item) => (
              <SwiperSlide
                key={item.id}
                style={{ width: "350px", height: "auto" }}
              >
                <ProductCard product={item} />
              </SwiperSlide>
            ))}
          </CustomSwiper>
        )}
      </div>
    </div>
  );
}

export default RecentlyViewedProducts;
