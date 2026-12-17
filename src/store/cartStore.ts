import { Product } from "@/utils/interface";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export interface CartItem extends Product {
  quantity: number;
}

interface CartState {
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  addToCartWithQty: (product: Product, quantity: number) => void;
  updateQuantity: (productId: string, type: "increase" | "decrease") => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getCartTotal: () => number;
  getTotalSavings: () => number;
  setProductAvailability: (
    variantId: string,
    inStock: boolean
  ) => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      cart: [],
      addToCart: (product) => {
        const currentCart = get().cart;
        const existingItem = currentCart.find((item) => item.id === product.id);
        if (existingItem) {
          set({
            cart: currentCart.map((item) =>
              item.id === product.id
                ? { ...item, quantity: item.quantity + 1 }
                : item
            ),
          });
        } else {
          set({ cart: [...currentCart, { ...product, quantity: 1 }] });
        }
      },
      setProductAvailability: (
        variantId,
        inStock
      ) => {
        set({
          cart: get().cart.map(
            (item) =>
              item.variantId === variantId
                ? {
                    ...item,
                    inStock,
                  }
                : item
          ),
        });
      },
      addToCartWithQty: (product, quantity) => {
        const currentCart = get().cart;
        const existingItem = currentCart.find((item) => item.id === product.id);
        if (existingItem) {
          set({
            cart: currentCart.map((item) =>
              item.id === product.id
                ? { ...item, quantity: item.quantity + quantity }
                : item
            ),
          });
        } else {
          set({ cart: [...currentCart, { ...product, quantity }] });
        }
      },
      removeFromCart: (productId) => {
        set({
          cart: get().cart.filter((item) => item.id !== productId),
        });
      },

      updateQuantity: (productId, type) => {
        const currentCart = get().cart;
        set({
          cart: currentCart.map((item) => {
            if (item.id === productId) {
              const newQty =
                type === "increase" ? item.quantity + 1 : item.quantity - 1;
              return { ...item, quantity: Math.max(1, newQty) };
            }
            return item;
          }),
        });
      },

      clearCart: () => set({ cart: [] }),

      getTotalItems: () => {
        return get()
          .cart
          .filter(
            (item) => item.inStock
          )
          .reduce(
            (acc, item) =>
              acc + item.quantity,
            0
          );
      },

      getCartTotal: () => {
        return get()
          .cart
          .filter(
            (item) => item.inStock
          )
          .reduce(
            (acc, item) =>
              acc +
              (item.price_after_discount ??
                item.price) *
                item.quantity,
            0
          );
      },

      getTotalSavings: () => {
        return get()
          .cart
          .filter(
            (item) => item.inStock
          )
          .reduce((acc, item) => {
            const discountedPrice =
              item.price_after_discount ??
              item.price;
      
            return (
              acc +
              (item.price -
                discountedPrice) *
                item.quantity
            );
          }, 0);
      },
    }),
    {
      name: "cart-storage",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
