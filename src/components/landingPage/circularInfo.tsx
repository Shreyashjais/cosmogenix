"use client";

import Image from "next/image";

const points = [
  {
    title: "Innovative",
    desc: "Advanced skincare science formulated for visible results.",
  },
  {
    title: "Revolutionary",
    desc: "Next-generation actives that transform your skin’s health.",
  },
  {
    title: "Regenerative",
    desc: "Deeply nourishes & repairs to renew skin from within.",
  },
];

export default function CircularInfo() {
  return (
    <section className="w-full  py-5">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 items-center">
        <div className="relative flex justify-center  items-center">
          <div className="relative w-[260px] h-[260px] sm:w-[320px] sm:h-[320px] lg:w-[480px] lg:h-[480px] rounded-full overflow-hidden">
            <Image
              src="/assets/circularInfo.png"
              alt="Cosmogenix"
              fill
              sizes="(max-width: 640px) 260px, (max-width: 1024px) 320px, 480px"
              className="object-cover"
            />
          </div>
        </div>
        <div className="md:space-y-10 space-y-4 ">
          {points.map((item, index) => (
            <div key={index} className="relative lg:ml-0 ml-2 ">
              <h3 className="font-header text-md md:text-2xl text-gray-900">
                {item.title}
              </h3>

              <p className="text-gray-600 mt-2 text-xs md:text-md">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
