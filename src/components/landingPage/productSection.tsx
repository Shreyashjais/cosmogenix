"use client";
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

  return (
    <div className="lg:py-10 py-4 max-w-7xl mx-auto p-6 w-full">
      <SectionHeader title={title} />
      
      <div className="mt-3 lg:mt-6 px-3">
        {!jsEnabled ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10 items-stretch">
            {products.map((item, idx) => (
              <ProductCard key={idx} product={item} />
            ))}
          </div>
        ) : (
          <CustomSwiper>
            {products.map((item, idx) => (
              <SwiperSlide key={idx} style={{ width: "350px", height: "auto" }}>
                <ProductCard product={item} />
              </SwiperSlide>
            ))}
          </CustomSwiper>
        )}
      </div>
    </div>
  );
}

export default ProductGridSection;