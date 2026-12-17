"use client";
import React from "react";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  alignLeft?: boolean;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  alignLeft = false,
  subtitle
}) => {
  return (
    <div
      className={`flex flex-col my-2 lg:my-5  justify-between px-3 ${
        alignLeft ? "items-start text-left" : "items-center text-center"
      }`}
    >
      <div className="relative w-full max-w-3xl flex flex-col gap-3 items-center justify-center">
        <div className="font-header text-2xl sm:text-3xl md:text-5xl font-semibold text-[#2d2d2d]">
          {title}
        </div>
        <div className=" text-md sm:text-lg md:text-xl   text-[#2d2d2d]">
          {subtitle}
        </div>

      </div>
    </div>
  );
};

export default SectionHeader;
