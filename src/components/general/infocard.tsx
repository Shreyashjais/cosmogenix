"use client";

import React from "react";
import Link from "next/link";

interface ButtonProps {
  text: string;
  href: string;
}

interface InfoCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  index: number;
  color?: string;
  button?: ButtonProps;
  height?: number;
}

export default function InfoCard({
  icon,
  title,
  description,
  color = "#b86b78",
  button,
  height = 50,
}: InfoCardProps) {
  const lightBg = `${color}15`;

  return (
    <div className=" px-2 rounded-2xl flex flex-col gap-3 transition-all duration-300">
      <div className="flex  gap-6">
        <div
          className="flex items-center justify-center rounded-full"
          style={{
            backgroundColor: lightBg,
            color,
            width: `${height}px`,
            height: `${height}px`,
            minWidth: `${height}px`,
          }}
        >
          {icon}
        </div>
        <div className="flex flex-col">
          <h3 className=" font-semibold text-[#2d2d2d] font-header text-sm uppercase  lg:text-md">
            {title}
          </h3>
          <p className="text-xs lg:text-sm text-gray-500 leading-relaxed mt-1">
            {description}
          </p>
        </div>
      </div>
      {button && (
        <div className="mt-2">
          <Link href={button.href}>
            <button className="w-full h-10 rounded-full bg-brand text-white text-xs tracking-[0.2em] transition-all duration-300 hover:bg-[#9a6666] active:scale-95">
              {button.text}
            </button>
          </Link>
        </div>
      )}
    </div>
  );
}
