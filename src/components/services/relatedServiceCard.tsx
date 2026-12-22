import Link from "next/link";
import Image from "next/image";

import { ServiceData } from "@/utils/interface";

interface Props {
  service: ServiceData;
}

function RelatedServiceCard({
  service,
}: Props) {
  return (
    <Link href={`/treatments/${service.slug}`}>
      <article
        className="
          group
          overflow-hidden
          rounded-[28px]
          bg-[#fbf6f1]
          border border-[#efe3dd]
          transition-all duration-500
          hover:-translate-y-1
        "
      >
        <div className="relative aspect-4/3 overflow-hidden">
          <Image
            src={service.image}
            alt={service.title}
            fill
            className="
              object-cover
              transition-transform
              duration-700
              group-hover:scale-105
            "
          />
        </div>

        <div className="p-6">
          <div className="flex flex-wrap gap-2 mb-4">
            {service.category.slice(0, 2).map((item) => (
              <span
                key={item}
                className="
                  px-3 py-1
                  rounded-full
                  text-[10px]
                  uppercase
                  tracking-[0.15em]
                  bg-[#f4e8e4]
                  text-brand
                "
              >
                {item}
              </span>
            ))}
          </div>

          <h3 className="font-serif text-2xl text-[#2d2d2d] mb-3">
            {service.title}
          </h3>

          <p className="text-gray-500 leading-7 line-clamp-2">
            {service.shortDescription}
          </p>

        
        </div>
      </article>
    </Link>
  );
}

export default RelatedServiceCard;