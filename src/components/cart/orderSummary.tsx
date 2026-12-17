"use client";
import { useCartStore } from "@/store/cartStore";
import { useState } from "react";
import { HiOutlineLockClosed } from "react-icons/hi";
import { IoBag } from "react-icons/io5";

export default function OrderSummary() {
  const { getCartTotal, getTotalSavings } = useCartStore();

  const total = getCartTotal();
  const savings = getTotalSavings();
  const subtotal = total + savings;
  const cart = useCartStore((state) => state.cart);
  const [loading, setLoading] = useState(false);
  const hasOutOfStockItems = cart.some(
    (item) => !item.inStock
  );
  const handleCheckout = async () => {
    if (hasOutOfStockItems) {
      return;
    }
  
    try {
      setLoading(true);
  
      const response = await fetch(
        "/api/checkout",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            lines: cart
              .filter(
                (item) => item.inStock
              )
              .map((item) => ({
                merchandiseId:
                  item.variantId,
                quantity:
                  item.quantity,
              })),
          }),
        }
      );
  
      const data =
        await response.json();
  
      if (!response.ok) {
        throw new Error(
          data.error ||
            "Checkout failed"
        );
      }
  
      window.location.href =
        data.checkoutUrl;
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-[2.5rem] p-8 border border-[#E8DED6] ">
      <div className="flex items-center gap-4 mb-8">
        <div className="text-brand bg-[#f2dadf] p-3 rounded-2xl">
          <IoBag />
        </div>
        <h2 className="text-2xl font-header font-bold text-[#2d2d2d]">
          Order Summary
        </h2>
      </div>

      <div className="space-y-4 text-sm border-b border-[#E8DED6] pb-6">
        <div className="flex justify-between">
          <span className="text-[#2d2d2d]">Subtotal</span>
          <span className="font-bold">₹{subtotal.toLocaleString("en-IN")}</span>
        </div>
        <div className="flex justify-between text-[#C8A296]">
          <span>Discount</span>
          <span className="font-bold">
            - ₹{savings.toLocaleString("en-IN")}
          </span>
        </div>
        <div className="flex justify-between text-[#2d2d2d] ">
          <span>Shipping</span>
          <span>FREE</span>
        </div>
      </div>

      <div className="flex justify-between items-center py-6">
        <span className="text-xl font-bold">Total</span>
        <span className="text-2xl font-bold">
          ₹{total.toLocaleString("en-IN")}
        </span>
      </div>

      <button
  onClick={handleCheckout}
  disabled={
    loading ||
    hasOutOfStockItems
  }
  className={`w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-3 shadow-lg transition-all ${
    loading ||
    hasOutOfStockItems
      ? "bg-gray-300 text-gray-500 cursor-not-allowed shadow-none"
      : "bg-brand text-white cursor-pointer active:scale-95 shadow-[#936A5E]/20"
  }`}
>
  {loading
    ? "Redirecting..."
    : hasOutOfStockItems
    ? "Remove Unavailable Items"
    : "Proceed to Checkout"}
</button>
{hasOutOfStockItems && (
  <p className="mb-4 mt-2 text-xs text-center font-medium text-brand">
    Remove unavailable products from your cart before checkout.
  </p>
)}

      <p className="flex items-center justify-center gap-2 text-[10px] text-gray-400 mt-6 font-bold uppercase tracking-widest">
        <HiOutlineLockClosed size={13} /> <div>Secure & Safe Checkout</div>
      </p>
    </div>
  );
}
