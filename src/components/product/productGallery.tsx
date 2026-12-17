"use client";

import Image from "next/image";
import { useState } from "react";

interface Props {
  images: string[];
}

function ProductGallery({ images }: Props) {
  const [active, setActive] = useState<string>(
    images?.[0] ?? ""
  );

  return (
    <div>
      <div className="relative w-full h-[400px] lg:h-[450px] rounded-2xl overflow-hidden">
        <Image
          src={active}
          alt="Product"
          fill
          className="object-cover"
        />
      </div>
      <div className="flex gap-3 mt-4">
        {images.map((img: string) => (
          <div
            key={img}
            className={`relative w-20 h-20 rounded-lg overflow-hidden cursor-pointer border ${
              active === img ? "border-brand border-2" : "border-gray-200 border-2"
            }`}
            onClick={() => setActive(img)}
          >
            <Image
              src={img}
              alt="Thumbnail"
              fill
              className="object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductGallery;