
"use client";

import { Drawer } from "antd";
import FilterSection from "./filterSection";
import { IoCloseOutline } from "react-icons/io5";

interface FilterDrawerProps {
  open: boolean;
  onClose: () => void;
  minPrice: number;
  maxPrice: number;
  inStockOnly: boolean;
  onMinPriceChange: (value: number) => void;
  onMaxPriceChange: (value: number) => void;
  onInStockChange: (value: boolean) => void;
  onClearAll: () => void;
}

export default function FilterDrawer({
  open,
  onClose,
  minPrice,
  maxPrice,
  inStockOnly,
  onMinPriceChange,
  onMaxPriceChange,
  onInStockChange,
  onClearAll,
}: FilterDrawerProps) {
  return (
    <Drawer
      title={
        <div className="flex justify-between items-center bg-[#fffffe]">
          <span className="font-header tracking-widest uppercase text-lg text-[#2d2d2d]">
            Filters
          </span>

          <div className="p-1 rounded-lg active:scale-95">
            <IoCloseOutline
              className="cursor-pointer text-xl text-gray-500"
              onClick={onClose}
            />
          </div>
        </div>
      }
      placement="left"
      onClose={onClose}
      open={open}
      width={320}
      closable={false}
      styles={{
        body: {
          backgroundColor: "#FFF9F2",
        },
      }}
    >
      <FilterSection
        minPrice={minPrice}
        maxPrice={maxPrice}
        inStockOnly={inStockOnly}
        onMinPriceChange={onMinPriceChange}
        onMaxPriceChange={onMaxPriceChange}
        onInStockChange={onInStockChange}
        onClearAll={onClearAll}
      />
    </Drawer>
  );
}
