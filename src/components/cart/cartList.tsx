"use client";
import { useCartStore } from "@/store/cartStore";
import CartItemCard from "./cartItemCard";
import Link from "next/link";
import { useState } from "react";
import ClearCartConfirmModal from "./clearCartConfirmModal";
import Image from "next/image";

export default function CartList() {
  const [openClearModal, setOpenClearModal] = useState(false);
  const cart = useCartStore((state) => state.cart);
  const { clearCart } = useCartStore();

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center text-center py-5 my-10 px-6  rounded-3xl">
        
        <div className="relative w-82 h-52 mb-6 opacity-90">
          <Image
            src="/assets/emptyBag.png" 
            alt="Empty cart"
            fill
            className=""
          />
        </div>
        <h2 className="text-xl font-header font-semibold text-[#2D2D2D] tracking-wide">
          Your bag is empty
        </h2>
      </div>
    );
  }
  return (
    <>
      {cart.map((item) => (
        <CartItemCard key={item.id} item={item} />
      ))}
      <div
        className="flex items-center justify-between p-6 
            group transition-all"
      >
        <div className="flex items-center justify-between w-full gap-4">
          <Link
            href="/"
            className="font-semibold text-[#2D2D2D] text-sm rounded-xl transition-all duration-200 cursor-pointer active:scale-95
              px-4 py-2 bg-[#F3EBE5]/50 border border-[#E8DED6] hover:bg-white"
          >
            Add More Products
          </Link>
          <button
            onClick={() => setOpenClearModal(true)}
            className="font-semibold text-[#2D2D2D] text-sm rounded-xl transition-all duration-200 cursor-pointer active:scale-95
              px-4 py-2 bg-[#F3EBE5]/50 border border-[#E8DED6] hover:bg-white"
          >
            Clear Cart
          </button>
        </div>
      </div>
      <ClearCartConfirmModal
        open={openClearModal}
        onCancel={() => setOpenClearModal(false)}
        onConfirm={() => {
          clearCart();
          setOpenClearModal(false);
        }}
      />
    </>
  );
}
