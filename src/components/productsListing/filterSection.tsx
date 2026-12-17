"use client";
import React, { useState } from "react";
import PriceRangeSelector from "./priceRangeSelector";
import { BsFilterLeft } from "react-icons/bs";

function FilterSection() {
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(10000);
  const [inStockOnly, setInStockOnly] = useState(true);

  return (
    <div className="w-full max-w-[280px] bg-[#fbf6f1] border-2 border-[#e8dfd7] shadow-sm rounded-2xl p-5 select-none">
      <div className="flex justify-between items-center mb-6">
        <div className="flex gap-2 items-center text-gray-800">
          <BsFilterLeft size={24} />
          <span className="font-header tracking-widest uppercase text-sm font-bold">
            Filters
          </span>
        </div>
        <button
          className="text-[11px] font-bold tracking-tighter text-brand hover:opacity-70 transition-opacity uppercase cursor-pointer"
          onClick={() => {
            setMinPrice(0);
            setMaxPrice(7900);
            setInStockOnly(false);
          }}
        >
          Clear All
        </button>
      </div>

      <div className="space-y-8">
        <div className="flex flex-col gap-3">
          <label className="text-sm font-semibold text-gray-700">
            Price Range
          </label>
          <PriceRangeSelector
            minPrice={minPrice}
            maxPrice={maxPrice}
            setMinPrice={setMinPrice}
            setMaxPrice={setMaxPrice}
          />
        </div>

        <hr className="border-gray-50" />

        <div className="flex justify-between items-center">
          <span className="text-sm font-semibold text-gray-700">
            In Stock Only
          </span>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              className="sr-only peer"
              checked={inStockOnly}
              onChange={() => setInStockOnly(!inStockOnly)}
            />
            <div
              className="w-10 h-5 bg-gray-200 peer-focus:outline-none 
            rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full
            peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:inset-s-[2px]
              after:bg-white after:border-gray-300 after:border
              after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#b86b78]"
            ></div>
          </label>
        </div>
      </div>
    </div>
  );
}

export default FilterSection;
