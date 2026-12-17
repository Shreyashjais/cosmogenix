"use client";

import Image from "next/image";
import { FaInstagram } from "react-icons/fa6";

interface InstaVideoCardProps {
  title: string;
  description: string;
  thumbnail: string;
  videoUrl: string;
}

function InstaVideoCard({
  title,
  description,
  thumbnail,
  videoUrl,
}: InstaVideoCardProps) {
  return (
    <div className="group text-left  bg-white rounded-2xl border-[#E8DED6] border">
      <div className="relative overflow-hidden rounded-2xl aspect-4/5">
        <Image
          src={thumbnail}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent" />
        <div className="absolute top-4 right-4">
  <div className="flex items-center justify-center h-10 w-10 rounded-full font-semibold bg-white/85 backdrop-blur-md shadow-lg border border-white/50">
    <FaInstagram className="text-brand text-lg" />
  </div>
</div>
        <div className="absolute inset-0 flex items-center justify-center">
          <button
            onClick={() => window.open(videoUrl, "_blank")}
            className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-white/90 backdrop-blur-md transition-transform duration-300 group-hover:scale-110"
          >
            <svg
              className="ml-0.5 h-5 w-5 text-brand"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </button>
        </div>
      </div>

      <div className="mt-2 p-4">
        <h3 className="  text-lg font-header font-semibold text-gray-900 leading-snug line-clamp-1">
          {title}
        </h3>

        <p className="lg:text-sm text-xs text-gray-500 leading-relaxed line-clamp-2 grow">
          {description}
        </p>
      </div>
    </div>
  );
}

export default InstaVideoCard;
