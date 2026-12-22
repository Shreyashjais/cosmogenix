
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";

import Breadcrumbs from "../general/breadcrumbs";
import ProductCard from "../product/productCard";
import FilterDrawer from "./filterDrawer";
import FilterSection from "./filterSection";

import { Product } from "@/utils/interface";
import { BsFilterLeft } from "react-icons/bs";

interface ProductListingProps {
  title: string;
  href: string;
  products: Product[];
  searchPlaceholder: string;
  description?: string;
}

interface FilterState {
  minPrice: number;
  maxPrice: number;
  inStockOnly: boolean;
}

const DEFAULT_MIN_PRICE = 0;
const DEFAULT_MAX_PRICE = 10000;
const MIN_PRICE_GAP = 100;
const URL_UPDATE_DELAY = 400;

function getValidPrice(
  value: string | null,
  fallback: number
): number {
  if (value === null) return fallback;

  const parsed = Number(value);

  if (!Number.isFinite(parsed)) return fallback;

  return Math.max(
    DEFAULT_MIN_PRICE,
    Math.min(DEFAULT_MAX_PRICE, parsed)
  );
}

function getFiltersFromSearch(search: string): FilterState {
  const params = new URLSearchParams(search);

  let minPrice = getValidPrice(
    params.get("minPrice"),
    DEFAULT_MIN_PRICE
  );

  let maxPrice = getValidPrice(
    params.get("maxPrice"),
    DEFAULT_MAX_PRICE
  );

  // Ensure a valid price range
  if (minPrice > maxPrice - MIN_PRICE_GAP) {
    minPrice = DEFAULT_MIN_PRICE;
    maxPrice = DEFAULT_MAX_PRICE;
  }

  return {
    minPrice,
    maxPrice,
    inStockOnly: params.get("inStock") === "true",
  };
}

function ProductListing({
  title,
  href,
  products,
  description,
}: ProductListingProps) {
 
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Initialize filters directly from URL
  const [filters, setFilters] = useState<FilterState>(() =>
    getFiltersFromSearch(searchParams.toString())
  );

  const { minPrice, maxPrice, inStockOnly } = filters;

  // Update filters together
  const updateFilter = useCallback(
    (updates: Partial<FilterState>) => {
      setFilters((previous) => ({
        ...previous,
        ...updates,
      }));
    },
    []
  );

  // Minimum price handler
  const handleMinPriceChange = useCallback(
    (value: number) => {
      updateFilter({
        minPrice: Math.max(
          DEFAULT_MIN_PRICE,
          Math.min(value, filters.maxPrice - MIN_PRICE_GAP)
        ),
      });
    },
    [filters.maxPrice, updateFilter]
  );

  // Maximum price handler
  const handleMaxPriceChange = useCallback(
    (value: number) => {
      updateFilter({
        maxPrice: Math.min(
          DEFAULT_MAX_PRICE,
          Math.max(value, filters.minPrice + MIN_PRICE_GAP)
        ),
      });
    },
    [filters.minPrice, updateFilter]
  );

  // Reset all filters
  const handleClearAll = useCallback(() => {
   setFilters({
  minPrice: DEFAULT_MIN_PRICE,
  maxPrice: DEFAULT_MAX_PRICE,
  inStockOnly: false,
});
  }, []);

  // Handle browser Back and Forward navigation
  useEffect(() => {
    const handlePopState = () => {
      setFilters(
        getFiltersFromSearch(window.location.search)
      );
    };

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  // Synchronize filters with URL after user interaction
  useEffect(() => {
    const timeout = window.setTimeout(() => {
      const params = new URLSearchParams(window.location.search);

      // Minimum price
      if (minPrice === DEFAULT_MIN_PRICE) {
        params.delete("minPrice");
      } else {
        params.set("minPrice", String(minPrice));
      }

      // Maximum price
      if (maxPrice === DEFAULT_MAX_PRICE) {
        params.delete("maxPrice");
      } else {
        params.set("maxPrice", String(maxPrice));
      }

      // Stock availability
      if (inStockOnly) {
        params.delete("inStock");
      } else {
        params.set("inStock", "false");
      }

      const query = params.toString();

      const nextUrl = query
        ? `${pathname}?${query}`
        : pathname;

      const currentUrl =
        window.location.pathname + window.location.search;

      if (nextUrl !== currentUrl) {
        window.history.replaceState(null, "", nextUrl);
      }
    }, URL_UPDATE_DELAY);

    return () => window.clearTimeout(timeout);
  }, [
    minPrice,
    maxPrice,
    inStockOnly,
    pathname,
  ]);

  // Frontend product filtering
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const price = Number(
        product.price_after_discount ?? product.price ?? 0
      );

      const matchesPrice =
        price >= minPrice && price <= maxPrice;

      const matchesStock =
        !inStockOnly || product.inStock;

      return matchesPrice && matchesStock;
    });
  }, [products, minPrice, maxPrice, inStockOnly]);

  const filterProps = {
    minPrice,
    maxPrice,
    inStockOnly,
    onMinPriceChange: handleMinPriceChange,
    onMaxPriceChange: handleMaxPriceChange,
    onInStockChange: (value: boolean) =>
      updateFilter({ inStockOnly: value }),
    onClearAll: handleClearAll,
  };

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

      <div className="my-4 lg:my-10">
        {/* Mobile filter button */}
        <div className="flex justify-end mb-4 lg:hidden">
          <button
            type="button"
            onClick={() => setIsDrawerOpen(true)}
            className="flex items-center gap-2 border border-[#e8dfd7] bg-[#fbf6f1] rounded-lg px-4 py-2 text-sm text-[#2d2d2d] font-medium"
          >
            <BsFilterLeft size={20} />
            Filters
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-8">
          {/* Desktop filters */}
          <aside className="hidden lg:block lg:col-span-1">
            <FilterSection {...filterProps} />
          </aside>

          {/* Product listing */}
          <div className="col-span-1 lg:col-span-3 flex flex-col gap-6">
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 items-stretch">
                {filteredProducts.map((item) => (
                  <ProductCard
                    key={item.id}
                    product={item}
                  />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <h3 className="font-header text-lg text-[#2d2d2d]">
                  No products found
                </h3>

                <p className="text-sm text-gray-500 mt-2">
                  Try adjusting your filters to see more products.
                </p>

                <button
                  type="button"
                  onClick={handleClearAll}
                  className="mt-4 text-sm font-semibold text-brand hover:opacity-70"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile filter drawer */}
      <div className="lg:hidden">
        <FilterDrawer
          open={isDrawerOpen}
          onClose={() => setIsDrawerOpen(false)}
          {...filterProps}
        />
      </div>
    </div>
  );
}

export default ProductListing;
