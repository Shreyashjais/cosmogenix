
import { founderData } from "@/utils/constant";
import Image from "next/image";
import {
  HiOutlineAcademicCap,
} from "react-icons/hi2";

function FounderSection() {
  return (
    <section className="w-full py-12 sm:py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-10 lg:gap-20 items-center">
          <div className="relative mx-auto w-full max-w-105 lg:mx-0">
            <div className="absolute -left-4 -top-4 h-full w-full rounded-[28px] border border-[#b86b78]/30 sm:-left-5 sm:-top-5" />
            <div className="relative aspect-4/5 w-full overflow-hidden rounded-3xl bg-[#f6eee9] shadow-sm">
              <Image
                src={founderData.image}
                alt={founderData.name}
                fill
                priority={false}
                sizes="(max-width: 1023px) 90vw, 420px"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          </div>
          <div className="pt-7 lg:pt-0">
            <div className="flex items-center gap-3">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand">
                Meet Our Founder
              </p>
            </div>
            <h2 className="mt-5 font-header text-3xl font-semibold leading-tight tracking-tight text-[#2d2d2d] sm:text-4xl lg:text-5xl">
              {founderData.name}
            </h2>
            <p className="my-3 text-sm font-medium tracking-wide text-brand sm:text-base">
              {founderData.designation}
            </p>
            <p className="max-w-2xl text-sm leading-7 text-[#68615f] sm:text-base sm:leading-8">
              {founderData.description}
            </p>
            <div className="mt-9">
              <div className="mb-4 flex items-center gap-2">
                <HiOutlineAcademicCap className="text-brand" size={20} />
                <h3 className="text-sm font-semibold uppercase tracking-wider text-[#2d2d2d]">
                  Qualifications & Expertise
                </h3>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {founderData.qualifications.map((item) => (
                  <div
                    key={item}
                    className="
                      flex items-start gap-3
                      rounded-xl
                      border border-[#eadfda]
                      bg-[#fbf6f1]
                      px-4 py-4
                      transition-all duration-300
                      hover:border-[#b86b78]/40
                      hover:shadow-sm
                    "
                  >
                    

                    <p className="text-xs font-medium leading-6 text-[#4d4542] sm:text-sm">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

export default FounderSection;
