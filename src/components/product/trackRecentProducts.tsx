
"use client";

import { useEffect } from "react";
import { Product } from "@/utils/interface";
import { useRecentlyViewedStore } from "@/store/recentlyViewedStore";

interface TrackRecentlyViewedProps {
  product: Product;
}

export default function TrackRecentlyViewed({
  product,
}: TrackRecentlyViewedProps) {
  const addToRecentlyViewed = useRecentlyViewedStore(
    (state) => state.addToRecentlyViewed
  );

  useEffect(() => {
    addToRecentlyViewed(product);
  }, [product, addToRecentlyViewed]);

  return null;
}
