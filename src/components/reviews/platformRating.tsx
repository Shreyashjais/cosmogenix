import Link from "next/link";
import { FaGoogle } from "react-icons/fa";
import { RiMedicineBottleLine } from "react-icons/ri";
import { MdHealthAndSafety } from "react-icons/md";
import { IoStar } from "react-icons/io5";
import { platformRatings } from "@/utils/constant";


const iconMap = {
  google: FaGoogle,
  medicine: RiMedicineBottleLine,
  health: MdHealthAndSafety,
};

function PlatformRating() {
  return (
    <section className="my-10">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {platformRatings.map((platform) => {
          const Icon =
            iconMap[
              platform.icon as keyof typeof iconMap
            ];

          return (
            <div
              key={platform.id}
              className="
                bg-white
                border
                border-[#E8DED6]
                rounded-xl
                p-6 pb-15
                transition-all
                duration-300
                hover:-translate-y-1 relative
              "
            >
              <div className="flex items-start justify-between">
                <div
                  className="
                    h-14
                    w-14
                    rounded-full
                    bg-[#f4e8e4]
                    flex
                    items-center
                    justify-center
                    text-brand
                  "
                >
                  <Icon size={26} />
                </div>

                <div className="text-right">
                  <p className="text-xs uppercase tracking-[0.2em] text-gray-400">
                    Reviews
                  </p>

                  <p className="text-[#2d2d2d] font-medium">
                    {platform.totalReviews}+
                  </p>
                </div>
              </div>

              <h3 className="font-serif text-3xl text-[#2d2d2d] mt-6">
                {platform.name}
              </h3>

              <div className="flex items-center gap-2 mt-4">
                <div className="flex text-brand">
                  {[...Array(5)].map((_, idx) => (
                    <IoStar
                      key={idx}
                      size={14}
                    />
                  ))}
                </div>

                <span className="text-[#2d2d2d] font-medium">
                  {platform.rating}
                </span>
              </div>

              <p className="text-gray-500 leading-7 mt-4">
                {platform.description}
              </p>

              <Link
                href={platform.reviewUrl}
                target="_blank"
                className="
                  inline-flex
                  items-center
                  mt-6
                  text-white bg-brand px-4 py-1.5 rounded-lg absolute
                  text-sm bottom-3 right-6
                  tracking-wide
                "
              >
                View Reviews
              </Link>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default PlatformRating;