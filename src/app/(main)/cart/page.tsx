"use client";

import { useEffect } from "react";
import CartList from "@/components/cart/cartList";
import OrderSummary from "@/components/cart/orderSummary";
import TrustBadges from "@/components/cart/trustBadges";
import SectionHeader from "@/components/general/sectionHeader";
import { useCartStore } from "@/store/cartStore";

export default function CartPage() {
  const cart = useCartStore((state) => state.cart);

  const setProductAvailability = useCartStore(
    (state) => state.setProductAvailability
  );

  const isCartEmpty = cart.length === 0;

  useEffect(() => {
    const validateCart = async () => {
      if (cart.length === 0) {
        return;
      }

      try {
        const response = await fetch(
          "/api/cart/validate",
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",
            },

            body: JSON.stringify({
              variantIds: cart.map(
                (item) => item.variantId
              ),
            }),
          }
        );

        if (!response.ok) {
          throw new Error(
            "Failed to validate cart"
          );
        }

        const variants =
          await response.json();

        variants.forEach(
          (
            variant: {
              id: string;
              availableForSale: boolean;
            }
          ) => {
            setProductAvailability(
              variant.id,
              variant.availableForSale
            );
          }
        );
      } catch (error) {
        console.error(
          "Cart validation failed:",
          error
        );
      }
    };

    validateCart();
  }, [
    cart.length, 
    setProductAvailability,
  ]);

  return (
    <div className="lg:my-10 my-6 px-4 md:px-6 lg:px-8 max-w-7xl w-full mx-auto">
      <SectionHeader title="Your Cart" />

      <div
        className={`grid grid-cols-1 ${
          isCartEmpty
            ? ""
            : "lg:grid-cols-3"
        } gap-10`}
      >
        <div
          className={`${
            isCartEmpty
              ? "col-span-1"
              : "lg:col-span-2"
          } space-y-6`}
        >
          <CartList />
        </div>

        {!isCartEmpty && (
          <div className="lg:col-span-1">
            <OrderSummary />
          </div>
        )}
      </div>

      {!isCartEmpty && (
        <TrustBadges />
      )}
    </div>
  );
}