
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { Product } from "@/utils/interface";

interface RecentlyViewedState {
  recentlyViewed: Product[];
  addToRecentlyViewed: (product: Product) => void;
  clearRecentlyViewed: () => void;
}

const MAX_RECENTLY_VIEWED = 10;

export const useRecentlyViewedStore = create<RecentlyViewedState>()(
  persist(
    (set) => ({
      recentlyViewed: [],

    addToRecentlyViewed: (product) => {
  set((state) => {
    const normalizedProduct = {
      ...product,
      small_description:
        product.small_description || product.description || "",
    };

    const filteredProducts = state.recentlyViewed.filter(
      (item) => item.id !== product.id
    );

    return {
      recentlyViewed: [
        normalizedProduct,
        ...filteredProducts,
      ].slice(0, MAX_RECENTLY_VIEWED),
    };
  });
},

      clearRecentlyViewed: () => {
        set({ recentlyViewed: [] });
      },
    }),
    {
      name: "cosmogenix-recently-viewed",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
