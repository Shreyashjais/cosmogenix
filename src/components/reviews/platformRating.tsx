
import Link from "next/link";
import { FaGoogle } from "react-icons/fa";
import { RiMedicineBottleLine } from "react-icons/ri";
import { MdHealthAndSafety } from "react-icons/md";
import { IoStar } from "react-icons/io5";
import { HiArrowUpRight } from "react-icons/hi2";
import { platformRatings } from "@/utils/constant";

const iconMap = {
  google: FaGoogle,
  medicine: RiMedicineBottleLine,
  health: MdHealthAndSafety,
};

function PlatformRating() {
  return (
    <section className="my-10 sm:my-14">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 lg:gap-6">
        {platformRatings.map((platform) => {
          const Icon =
            iconMap[platform.icon as keyof typeof iconMap];

          return (
            <div
              key={platform.id}
              className="
                group relative flex h-full flex-col
                bg-white
                border border-[#E8DED6]
                rounded-2xl
                p-5 sm:p-7
                transition-all duration-300
                hover:-translate-y-1
                hover:border-[#b86b78]/40
                hover:shadow-[0_12px_35px_rgba(45,45,45,0.07)]
              "
            >
              <div className="flex items-start justify-between">
                <div
                  className="
                    h-14 w-14
                    rounded-full
                    bg-[#f4e8e4]
                    flex items-center justify-center
                    text-brand
                    transition-transform duration-300
                    group-hover:scale-105
                  "
                >
                  <Icon size={26} />
                </div>

                <div className="text-right">
                  <p className="text-[10px] uppercase tracking-[0.18em] text-gray-400 font-semibold">
                    Reviews
                  </p>

                  <p className="text-[#2d2d2d] font-semibold text-sm mt-1">
                    {platform.totalReviews}+
                  </p>
                </div>
              </div>
              <h3 className="font-header text-2xl sm:text-3xl font-semibold tracking-tight text-[#2d2d2d] mt-7">
                {platform.name}
              </h3>
              <div className="flex items-center gap-2.5 mt-4">
                <div className="flex items-center gap-0.5 text-brand">
                  {[...Array(5)].map((_, idx) => (
                    <IoStar key={idx} size={14} />
                  ))}
                </div>

                <span className="text-[#2d2d2d] text-sm font-semibold">
                  {platform.rating}
                </span>
              </div>
              <p className="text-[#77716e] text-sm leading-7 mt-4 flex-1">
                {platform.description}
              </p>
              <div className="mt-7 pt-5 border-t border-[#f0eae6]">
                <Link
                  href={platform.reviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    inline-flex items-center justify-center
                    w-full
                    text-white bg-brand
                    px-4 py-3
                    rounded-lg
                    text-xs sm:text-sm font-semibold
                    uppercase tracking-wider
                    transition-all duration-300
                    hover:opacity-90
                    hover:shadow-md
                    active:scale-[0.98]
                  "
                >
                  View Reviews
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default PlatformRating;
