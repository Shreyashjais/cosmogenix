
"use client";

import Image from "next/image";

const points = [
  {
    number: "01",
    title: "Innovative",
    desc: "Advanced skincare science formulated for visible results.",
  },
  {
    number: "02",
    title: "Revolutionary",
    desc: "Next-generation actives that transform your skin’s health.",
  },
  {
    number: "03",
    title: "Regenerative",
    desc: "Deeply nourishes & repairs to renew skin from within.",
  },
];

export default function CircularInfo() {
  return (
    <section className="w-full overflow-hidden py-10 sm:py-14 lg:py-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-9 px-5 sm:px-8 md:grid-cols-2 md:gap-10 lg:gap-20 lg:px-12">

        {/* Image */}
        <div className="relative flex justify-center md:justify-start">
          <div className="relative aspect-square w-full max-w-70 overflow-hidden rounded-full bg-[#F6F0EC] sm:max-w-85 lg:max-w-125">
            <Image
              src="/assets/circularInfo.png"
              alt="Cosmogenix skincare philosophy"
              fill
              priority={false}
              sizes="(max-width: 639px) 280px, (max-width: 1023px) 340px, 500px"
              className="object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>

        </div>

        {/* Information */}
        <div className="flex flex-col gap-6 sm:gap-8 lg:gap-10">
          {points.map((item, index) => (
            <div
              key={item.number}
              className="relative pb-5 last:border-0 last:pb-0 sm:pb-7"
            >
              <div className="flex items-start gap-4 sm:gap-5">
                <span className="mt-1 text-xs font-semibold tracking-widest text-[#b86b78] sm:text-sm">
                  {item.number}
                </span>

                <div className="min-w-0 flex-1">
                  <h3 className="font-header text-lg font-semibold leading-snug text-[#2d2d2d] sm:text-xl lg:text-2xl">
                    {item.title}
                  </h3>

                  <p className="mt-2 max-w-md text-xs leading-6 text-gray-600 sm:text-sm sm:leading-7 lg:text-base">
                    {item.desc}
                  </p>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
