"use client";
import Image from "next/image";
import { useCartStore, CartItem } from "@/store/cartStore";
import { RxCross2 } from "react-icons/rx";
import { useState } from "react";
import CartItemRemovalModal from "./cartItemRemovalModal";

interface Props {
  item: CartItem;
}

export default function CartItemCard({ item }: Props) {
  const { updateQuantity, removeFromCart } = useCartStore();

  const formatCurrency = (val: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
    }).format(val);

  const [openConfirm, setOpenConfirm] = useState(false);

  return (
    <div className="group bg-white rounded-4xl p-4 md:p-5 flex flex-col md:flex-row gap-6 border border-[#E8DED6] relative hover:shadow-xl hover:shadow-[#936A5E]/5 transition-all duration-300">
      <button
        onClick={() => setOpenConfirm(true)}
        className="absolute cursor-pointer active:scale-95 duration-200 transition-all top-4 right-4 w-8 h-8 flex items-center justify-center bg-[#F3EBE5] rounded-full text-gray-500"
        aria-label="Remove item"
      >
        <RxCross2 size={16} />
      </button>
      <div className="relative w-full md:w-36 h-36 rounded-2xl overflow-hidden shrink-0 bg-[#F6F4F1]">
        <Image
          src={item.thumbnail}
          alt={item.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>
      <div className="flex-1 flex flex-col justify-between py-1">
        <div className="space-y-1">
          <h3 className="text-xl font-header font-bold text-[#2D2D2D] leading-tight">
            {item.title}
          </h3>
          {!item.inStock && (
            <div
              className="
        inline-flex
        items-center
        rounded-full
        bg-[#F2DADF]
        px-3
        py-1
        text-[10px]
        font-semibold
        uppercase
        tracking-wide
        text-brand
      "
            >
              Currently Unavailable
            </div>
          )}
          <div className="flex items-center gap-2"></div>
        </div>
        <div className="flex items-end justify-between mt-4 md:mt-0">
          <div className="space-y-1">
            <div className="flex items-center gap-3">
              <p className="text-xl font-bold text-[#2D2D2D]">
                {formatCurrency(item.price_after_discount)}
              </p>
            </div>
          </div>
          <div className="flex items-center bg-[#F3EBE5]/50 border border-[#E8DED6] rounded-xl px-1 py-1 ">
            <button
              disabled={!item.inStock}
              onClick={() => updateQuantity(item.id, "decrease")}
              className={`w-8 h-8 flex items-center justify-center font-bold transition-colors ${
                item.inStock
                  ? "text-gray-600 hover:text-brand cursor-pointer"
                  : "text-gray-400 cursor-not-allowed"
              }`}
            >
              −
            </button>
            <span className="font-bold text-sm min-w-6 text-center text-[#2D2D2D]">
              {item.quantity}
            </span>
            <button
              disabled={!item.inStock}
              onClick={() => updateQuantity(item.id, "increase")}
              className={`w-8 h-8 flex items-center justify-center font-bold transition-colors ${
                item.inStock
                  ? "text-gray-600 hover:text-brand cursor-pointer"
                  : "text-gray-400 cursor-not-allowed"
              }`}
            >
              +
            </button>
          </div>
        </div>
      </div>
      <CartItemRemovalModal
        open={openConfirm}
        itemTitle={item.title}
        onCancel={() => setOpenConfirm(false)}
        onConfirm={() => {
          removeFromCart(item.id);
          setOpenConfirm(false);
        }}
      />
    </div>
  );
}
