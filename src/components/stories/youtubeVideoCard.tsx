"use client";

import Image from "next/image";

interface YoutubeVideoCardProps {
  title: string;
  description: string;
  thumbnail: string;
  videoUrl: string;
  duration: string;
}

function YoutubeVideoCard({
  title,
  description,
  thumbnail,
  videoUrl,
  duration,
}: YoutubeVideoCardProps) {
  return (
    <div className="group text-left">
      <div className="relative overflow-hidden rounded-2xl aspect-video">
        <Image
          src={thumbnail}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-all" />

        <div className="absolute bottom-2 right-2 rounded-md bg-black/80 px-1.5 py-0.5 text-[10px] text-white">
          {duration}
        </div>

        <div className="absolute inset-0 flex items-center justify-center">
          <button
            onClick={() => window.open(videoUrl, "_blank")}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/90 backdrop-blur-md transition-transform duration-300 group-hover:scale-110"
          >
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="ml-0.5 h-4 w-4 text-red-600"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </button>
        </div>
      </div>

      <div className="mt-3">
        <h3 className="font-serif text-base lg:text-lg text-[#2d2d2d] line-clamp-2">
          {title}
        </h3>

        <p className="mt-1 text-xs lg:text-sm text-[#6e7688] line-clamp-2">
          {description}
        </p>
      </div>
    </div>
  );
}

export default YoutubeVideoCard;
