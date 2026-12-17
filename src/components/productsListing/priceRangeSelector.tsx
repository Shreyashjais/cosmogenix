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

const PriceRangeSelector = ({
  minPrice,
  maxPrice,
  setMinPrice,
  setMaxPrice,
  minLimit = 0,
  maxLimit = 10000,
}: PriceRangeProps) => {
  const handleMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Math.min(Number(e.target.value), maxPrice - 100);
    setMinPrice(value);
  };

  const handleMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Math.max(Number(e.target.value), minPrice + 100);
    setMaxPrice(value);
  };

  const formatPrice = (num: number) => `₹${num}`;

  return (
    <div className="space-y-4 mt-4">
      <div className="relative h-2 w-full bg-gray-200 rounded-lg">
        <div
          className="absolute h-2 bg-brand rounded-lg"
          style={{
            left: `${(minPrice / maxLimit) * 100}%`,
            right: `${100 - (maxPrice / maxLimit) * 100}%`,
          }}
        />

        <input
          type="range"
          min={minLimit}
          max={maxLimit}
          step={100}
          value={minPrice}
          onChange={handleMinChange}
          className="absolute w-full h-2 bg-transparent appearance-none pointer-events-none cursor-pointer z-20 accent-brand-slider [&::-webkit-slider-thumb]:pointer-events-auto"
        />
        <input
          type="range"
          min={minLimit}
          max={maxLimit}
          step={100}
          value={maxPrice}
          onChange={handleMaxChange}
          className="absolute w-full h-2 bg-transparent appearance-none pointer-events-none cursor-pointer z-20 accent-brand-slider [&::-webkit-slider-thumb]:pointer-events-auto"
        />
      </div>

      <div className="flex justify-between text-xs text-[#495560]">
        <span> {formatPrice(minPrice)}</span>
        <span>{formatPrice(maxPrice)}</span>
      </div>
    </div>
  );
};

export default PriceRangeSelector;
