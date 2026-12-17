"use client";

import { googleReviews } from "@/utils/constant";
import { FaGoogle } from "react-icons/fa";
import { IoStar } from "react-icons/io5";

function GoogleReviews() {
  return (
    <section className="py-16">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-brand">
            Verified Reviews
          </p>

          <h2 className="text-2xl md:text-3xl font-serif text-[#2d2d2d] mt-3">
            Google Reviews
          </h2>

          <p className="text-gray-500 mt-3 max-w-2xl leading-7">
            Genuine experiences shared by patients who trusted
            Cosmogenix for their skin, hair, and aesthetic care.
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
        {googleReviews.map((review) => {
          const initials = review.name
            .split(" ")
            .map((word) => word[0])
            .join("")
            .slice(0, 2);

          return (
            <article
              key={review.id}
              className="
                bg-white
                border
                border-[#E8DED6]
                rounded-xl
                p-6
                transition-all
                duration-300
                hover:-translate-y-1
              "
            >
              <div className="flex items-start justify-between">
                <div className="flex gap-4 items-center">
                  <div
                    className="
                      h-12
                      w-12
                      rounded-full
                      bg-[#f4e8e4]
                      text-brand
                      flex
                      items-center
                      justify-center
                      font-medium
                    "
                  >
                    {initials}
                  </div>

                  <div>
                    <h3 className="font-medium text-[#2d2d2d]">
                      {review.name}
                    </h3>
                  </div>
                </div>
                <FaGoogle
                  className="text-brand"
                  size={18}
                />
              </div>

              <div className="flex text-brand gap-1 mt-5">
                {[...Array(review.rating)].map(
                  (_, idx) => (
                    <IoStar
                      key={idx}
                      size={14}
                    />
                  )
                )}
              </div>

              <p className="text-gray-500 leading-7 mt-5">
                &quot;{review.review}&quot;
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default GoogleReviews;