"use client";
import { useState } from "react";
import Breadcrumbs from "../general/breadcrumbs";
import ProductCard from "../product/productCard";
import { Product } from "@/utils/interface";
import FilterDrawer from "./filterDrawer";

interface ProductListingProps {
  title: string;
  href: string;
  products: Product[];
  searchPlaceholder: string;
  description?: string;
}

function ProductListing({
  title,
  href,
  products,

  description,
}: ProductListingProps) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
 
  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: title, href },
  ];


  return (
    <div className="max-w-7xl mx-auto lg:my-10 my-6 px-4 md:px-6 lg:px-8">
      <Breadcrumbs items={breadcrumbItems} />
      <div className="my-3 font-header text-[#2d2d2d] uppercase tracking-wide text-sm md:text-base">
        {description}
      </div>

      <div className="grid grid-cols-4 gap-8 my-4 lg:my-10">
     
        <div className="col-span-4 lg:col-span-4 flex flex-col gap-6">
      
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-5 mt-3 px-4 md:px-0 items-stretch">
            {products.map((item, idx) => (
              <ProductCard key={idx} product={item} />
            ))}
          </div>

        </div>
      </div>
      <FilterDrawer
        open={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
      />
    </div>
  );
}

export default ProductListing;
