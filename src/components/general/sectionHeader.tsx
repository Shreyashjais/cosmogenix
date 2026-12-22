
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
  subtitle,
}) => {
  return (
    <div
      className={`flex flex-col my-2 lg:my-3 px-3 ${
        alignLeft ? "items-start text-left" : "items-center text-center"
      }`}
    >
      <div className="w-full max-w-3xl flex flex-col gap-2">
        <h2 className="font-header text-2xl sm:text-3xl md:text-4xl font-semibold text-[#2d2d2d]">
          {title}
        </h2>

        {subtitle && (
          <p className="text-sm sm:text-lg md:text-xl text-[#2d2d2d]">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
};

export default SectionHeader;
