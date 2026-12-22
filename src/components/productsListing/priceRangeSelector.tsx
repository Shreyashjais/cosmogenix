"use client";

import React from "react";

interface PriceRangeProps {
  minPrice: number;
  maxPrice: number;
  setMinPrice: (val: number) => void;
  setMaxPrice: (val: number) => void;
  minLimit?: number;
  maxLimit?: number;
}

const MIN_GAP = 100;

const formatPrice = (num: number) => `₹${num.toLocaleString("en-IN")}`;

const PriceRangeSelector = ({
  minPrice,
  maxPrice,
  setMinPrice,
  setMaxPrice,
  minLimit = 0,
  maxLimit = 10000,
}: PriceRangeProps) => {
  const range = maxLimit - minLimit;

  const minPercent =
    range > 0 ? ((minPrice - minLimit) / range) * 100 : 0;

  const maxPercent =
    range > 0 ? ((maxPrice - minLimit) / range) * 100 : 100;

  const selectedWidth = Math.max(
    0,
    Math.min(100, maxPercent - minPercent)
  );

  const handleMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Math.min(Number(e.target.value), maxPrice - MIN_GAP);
    setMinPrice(Math.max(minLimit, value));
  };

  const handleMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Math.max(Number(e.target.value), minPrice + MIN_GAP);
    setMaxPrice(Math.min(maxLimit, value));
  };

  return (
    <div className="space-y-4 mt-4">
      <div className="relative h-6 flex items-center">
        {/* Background track */}
        <div className="absolute inset-x-0 h-2 bg-gray-200 rounded-full" />

        {/* Selected price range */}
        <div
          className="absolute h-2 bg-[#b86b78] rounded-full"
          style={{
            left: `${minPercent}%`,
            width: `${selectedWidth}%`,
          }}
        />

        {/* Minimum price */}
        <input
          type="range"
          min={minLimit}
          max={maxLimit}
          step={100}
          value={minPrice}
          onChange={handleMinChange}
          aria-label="Minimum price"
          className="price-range-input"
          style={{ zIndex: minPrice > maxLimit - 200 ? 5 : 3 }}
        />

        {/* Maximum price */}
        <input
          type="range"
          min={minLimit}
          max={maxLimit}
          step={100}
          value={maxPrice}
          onChange={handleMaxChange}
          aria-label="Maximum price"
          className="price-range-input"
          style={{ zIndex: 4 }}
        />
      </div>

      <div className="flex justify-between text-xs text-[#495560]">
        <span>{formatPrice(minPrice)}</span>
        <span>{formatPrice(maxPrice)}</span>
      </div>
    </div>
  );
};

export default PriceRangeSelector;