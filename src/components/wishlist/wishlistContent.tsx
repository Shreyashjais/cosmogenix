
"use client";

import Link from "next/link";
import { useWishlistStore } from "@/store/wishlistStore";
import ProductCard from "../product/productCard";

export default function WishlistContent() {
  const wishlist = useWishlistStore((state) => state.wishlist);

  if (wishlist.length === 0) {
    return (
      <div className="min-h-100 flex flex-col items-center justify-center text-center px-4">
        <div className="w-20 h-20 rounded-full bg-[#f2dadf] flex items-center justify-center mb-6">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="34"
            height="34"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#b86b78"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
          </svg>
        </div>

        <h2 className="font-header text-xl sm:text-2xl font-bold text-[#2d2d2d]">
          Your wishlist is empty
        </h2>

        <p className="text-sm text-[#716967] mt-3 max-w-sm leading-relaxed">
          You haven&apos;t saved any products yet. Explore our collection
          and add your favourites to your wishlist.
        </p>
        <Link
          href="/products"
          className="mt-7 inline-flex items-center justify-center rounded-full bg-[#b86b78] text-white px-7 py-3 text-xs font-semibold uppercase tracking-wider hover:bg-[#a75b68] transition-all active:scale-95 duration-200"
        >
          Explore Products
        </Link>
      </div>
    );
  }

  return (
    <>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 py-4 sm:gap-6">
        {wishlist.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </>
  );
}
