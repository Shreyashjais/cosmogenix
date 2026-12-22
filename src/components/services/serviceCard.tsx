"use client";

import Image from "next/image";
import Link from "next/link";

interface ServiceCardProps {
  service: {
    id: number;
    slug: string;
    title: string;
    image: string;
    shortDescription: string;
    duration: string;
    sessions: string;
    downtime: string;
    category: string[];
  };
}

const categoryLabelMap: Record<string, string> = {
  popular: "MOST LOVED",
  recommended: "DOCTOR RECOMMENDED",
  signature: "SIGNATURE",
  skin: "SKIN CARE",
  hair: "HAIR CARE",
  laser: "LASER CARE",
};

export default function ServiceCard({
  service,
}: ServiceCardProps) {
  const primaryBadge =
    categoryLabelMap[service.category[0]] || "PREMIUM CARE";

  return (
    <Link
      href={`/treatments/${service.slug}`}
      className="group block h-full"
    >
      <div
        className="
          flex h-full flex-col overflow-hidden
          rounded-2xl
          border border-[#E8DDD3]
          bg-white
          transition-all duration-500
        
          hover:shadow-[0_20px_60px_rgba(181,148,123,0.14)]
        "
      >
        <div className="relative h-[320px] rounded-2xl overflow-hidden">
          <Image
            src={service.image}
            alt={service.title}
            fill
            className="
              object-cover
              transition-transform duration-700 rounded-2xl
              group-hover:scale-105 
            "
          />
          <div className="absolute  " />
          <div className="absolute left-5 top-5">
            <div
              className="inline-block text-[10px] font-semibold text-brand bg-white/90 px-3 py-1 rounded-full uppercase tracking-wide
              "
            >
              {primaryBadge}
            </div>
          </div>
        </div>
        <div className="flex flex-1 flex-col p-6">
          <div className="space-y-4">
            <h3
              className="
              text-lg font-header font-semibold text-gray-900 leading-snug line-clamp-1
              "
            >
              {service.title}
            </h3>

            <p
              className="
             lg:text-sm text-xs text-gray-500 leading-relaxed line-clamp-2 grow
              "
            >
              {service.shortDescription}
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            <div
              className="
                inline-block text-[10px] font-semibold text-brand bg-[#f2dadf] px-3 py-1 rounded-full uppercase tracking-wide
              "
            >
              {service.duration}
            </div>
            <div
              className="
              inline-block text-[10px] font-semibold text-brand bg-[#f2dadf] px-3 py-1 rounded-full uppercase tracking-wide
              "
            >
              {service.sessions}
            </div>

            <div
              className="
              inline-block text-[10px] font-semibold text-brand bg-[#f2dadf] px-3 py-1 rounded-full uppercase tracking-wide
              "
            >
              {service.downtime}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}