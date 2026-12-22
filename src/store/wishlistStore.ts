import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { Product } from "@/utils/interface";

interface WishlistState {
  wishlist: Product[];
  addToWishlist: (product: Product) => void;
  removeFromWishlist: (productId: string) => void;
  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: string) => boolean;
  clearWishlist: () => void;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      wishlist: [],

      addToWishlist: (product) => {
        set((state) => {
          const alreadyExists = state.wishlist.some(
            (item) => item.id === product.id,
          );

          if (alreadyExists) return state;

          return {
            wishlist: [...state.wishlist, product],
          };
        });
      },

      removeFromWishlist: (productId) => {
        set((state) => ({
          wishlist: state.wishlist.filter((item) => item.id !== productId),
        }));
      },

      toggleWishlist: (product) => {
        const exists = get().wishlist.some((item) => item.id === product.id);

        if (exists) {
          get().removeFromWishlist(product.id);
        } else {
          get().addToWishlist(product);
        }
      },

      isInWishlist: (productId) => {
        return get().wishlist.some((item) => item.id === productId);
      },

      clearWishlist: () => {
        set({ wishlist: [] });
      },
    }),
    {
      name: "cosmogenix-wishlist",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
