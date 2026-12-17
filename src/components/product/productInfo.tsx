"use client";
import { ProductData } from "@/utils/interface";
import QuantitySelector from "./quantitySelector";
import { FaStar } from "react-icons/fa";
import { useState } from "react";
import { useCartStore } from "@/store/cartStore";
import { useRouter } from "next/navigation";
import { message } from "antd";

interface Props {
  product: ProductData;
}

function ProductInfo({ product }: Props) {
  const [qty, setQty] = useState<number>(1);
  const router = useRouter();
  const addToCartWithQty = useCartStore((state) => state.addToCartWithQty);
  const formatCurrency = (val: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(val);

  const handleAddToCart = () => {
    if (!product.inStock) {
      message.error("This product is currently sold out");
      return;
    }

    addToCartWithQty(product, qty);
    router.push("/cart");
  };
  return (
    <div className="space-y-4 ">
      <div className="text-sm text-gray-500 flex items-center gap-2">
        <FaStar className="text-brand" size={12} />
        {product.rating} / 5
      </div>

      <h1 className="text-3xl font-header">{product.title}</h1>
      <p className="text-gray-500 ">{product.description}</p>

      <div className="flex items-center gap-3">
        <span className="text-2xl font-semibold text-[#2d2d2d]">
          {formatCurrency(product.price_after_discount ?? product.price)}
        </span>

        {product.percent_off ? (
          <>
            <span className="line-through text-gray-400">
              {formatCurrency(product.price)}
            </span>

            <span className="text-brand text-sm">
              {product.percent_off}% OFF
            </span>
          </>
        ) : null}
      </div>
      <div className="text-sm text-gray-500"></div>
      <div className="flex items-center gap-4">
        {product.inStock && <QuantitySelector qty={qty} setQty={setQty} />}
        <button
          disabled={!product.inStock}
          onClick={handleAddToCart}
          className={`px-4 py-1.5 text-sm rounded-full border-2 font-medium transition-all duration-200 ${
            product.inStock
              ? "bg-brand text-white border-brand cursor-pointer hover:shadow-md active:scale-95"
              : "bg-gray-200 text-gray-500 border-gray-200 cursor-not-allowed"
          }`}
        >
          {product.inStock ? "Buy Now" : "Sold Out"}
        </button>
      </div>
    </div>
  );
}

export default ProductInfo;
