
"use client";

import { Product } from "@/utils/interface";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { AiOutlineShoppingCart } from "react-icons/ai";
import { FaStar, FaHeart, FaRegHeart } from "react-icons/fa";
import { useCartStore } from "@/store/cartStore";
import { useWishlistStore } from "@/store/wishlistStore";
import { message } from "antd";

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const {
    title,
    thumbnail,
    rating,
    slug,
    price_after_discount,
    small_description,
    inStock,
  } = product;

  const formatCurrency = (val: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(val);

  const addToCart = useCartStore((state) => state.addToCart);

  const toggleWishlist = useWishlistStore(
    (state) => state.toggleWishlist
  );

  const isWishlisted = useWishlistStore((state) =>
    state.wishlist.some((item) => item.id === product.id)
  );

  const handleAddToCart = (e?: React.MouseEvent) => {
    if (!inStock) {
      message.error("This product is currently out of stock");
      return;
    }

    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }

    addToCart(product);
    message.success("Product added to cart");
  };

  const handleWishlist = (
    e: React.MouseEvent<HTMLButtonElement>
  ) => {
    e.preventDefault();
    e.stopPropagation();

    toggleWishlist(product);

    if (isWishlisted) {
      message.success("Removed from wishlist");
    } else {
      message.success("Added to wishlist");
    }
  };

  return (
    <div
      className="group w-full bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden"
    >
      <div
        className="relative bg-[#F6F4F1] rounded-2xl overflow-hidden flex items-center justify-center transition-all duration-500 hover:shadow-xl shrink-0"
      >
        {/* Rating, Availability and Wishlist */}
        <div className="absolute top-5 left-5 right-5 flex justify-between items-center z-10">
          <div className="bg-white/90 px-3 py-1 rounded-full flex items-center gap-1 text-xs font-semibold shadow-sm">
            <FaStar className="text-brand" size={12} />
            <span>{(rating ?? 5).toFixed(1)}</span>
          </div>

          <div className="flex items-center gap-2">
            <div
              className={`px-3 py-1 rounded-full text-[10px] tracking-wide font-semibold shadow-sm ${
                inStock
                  ? "bg-white text-brand"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {inStock ? "AVAILABLE" : "SOLD OUT"}
            </div>

            <button
              type="button"
              onClick={handleWishlist}
              aria-label={
                isWishlisted
                  ? "Remove from wishlist"
                  : "Add to wishlist"
              }
              title={
                isWishlisted
                  ? "Remove from wishlist"
                  : "Add to wishlist"
              }
              className="w-7 h-7 cursor-pointer rounded-full bg-white/90 shadow-sm flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95"
            >
              {isWishlisted ? (
                <FaHeart className="text-[#b86b78] text-sm" />
              ) : (
                <FaRegHeart className="text-[#2d2d2d] text-sm" />
              )}
            </button>
          </div>
        </div>

        {/* Product Image */}
        <Image
          src={thumbnail}
          alt={title}
          width={300}
          height={400}
          loading="lazy"
          className="w-full h-80 lg:h-95 object-cover transition-transform duration-500 group-hover:scale-115"
        />

        {/* Add to Cart */}
        <div className="absolute cursor-pointer bottom-5 sm:left-5 sm:right-5 left-3 right-3 flex items-center gap-3 z-10">
          <div
            onClick={inStock ? handleAddToCart : undefined}
            className={`flex-1 rounded-full flex items-center justify-between pl-3 sm:pl-5 pr-3 py-2.5 shadow-sm transition-all duration-200 ${
              inStock
                ? "bg-white cursor-pointer"
                : "bg-gray-100 cursor-not-allowed opacity-90"
            }`}
          >
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                handleAddToCart();
              }}
              className="sm:text-sm text-xs font-bold uppercase font-header text-[#2d2d2d] cursor-pointer tracking-wide"
            >
              {inStock ? "Buy" : "Sold Out"}
            </button>

            <div className="text-right flex gap-2 items-center">
              <p className="lg:text-sm text-xs font-semibold text-[#2d2d2d]">
                {formatCurrency(price_after_discount)}
              </p>
            </div>
          </div>

          <button
            disabled={!inStock}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              handleAddToCart();
            }}
            className={`w-10 h-10 rounded-full flex items-center justify-center shadow-sm ${
              inStock
                ? "bg-white cursor-pointer"
                : "bg-gray-200 cursor-not-allowed opacity-90"
            }`}
          >
            <AiOutlineShoppingCart className="text-lg" />
          </button>
        </div>
      </div>

      {/* Product Information */}
      <div className="mt-5 px-3 pb-4 flex flex-col flex-1">
        <div className="flex justify-between items-start gap-3 mb-2">
          <h3 className="text-sm sm:text-lg font-header font-bold text-gray-900 leading-snug line-clamp-1">
            {title}
          </h3>
        </div>

        <p className="lg:text-sm text-xs text-gray-500 leading-relaxed line-clamp-2 grow">
          {small_description}
        </p>

        <div className="mt-auto pt-3 flex justify-between">
          <div></div>
          <Link
            href={`/products/${slug}`}
            className="inline-block text-[10px] font-semibold text-brand bg-[#f2dadf] px-3 py-1 rounded-full uppercase tracking-wide cursor-pointer transition-all duration-200 active:scale-95"
          >
            VIEW DETAILS
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
