"use client";

import Image from "next/image";
import React from "react";
import InfoCard from "../general/infocard";

interface InfoItem {
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
  description?: string;
}

interface InfoDisplayCardProps {
  image: string;
  title: string;
  data: InfoItem[];
  imageHeight?: string;
}

function InfoDisplayCard({
  image,
  title,
  data,
  imageHeight = "h-[200px] lg:h-[280px]",
}: InfoDisplayCardProps) {
  return (
    <div className="w-full h-full flex flex-col rounded-xl bg-[#fbf6f1] border border-[#e8dfd7] shadow-sm overflow-hidden">
      
 
      <div className={`relative w-full ${imageHeight}`}>
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-500"
        />
      </div>

      <div className="font-header my-4 mx-4 text-[#2d2d2d] font-semibold text-sm lg:text-base">
        {title}
      </div>

      <div className="grid grid-cols-1 my-4 px-4 gap-6">
        {data.map((item, index) => (
          <InfoCard
            key={index}
            index={index}
            icon={item.icon}
            title={item.title}
            description={item.subtitle ?? item.description ?? ""}
          />
        ))}
      </div>
    </div>
  );
}

export default InfoDisplayCard;