"use client";

import Image from "next/image";
import Link from "next/link";

export default function NotFound() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#F7F3EC]">
      <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-[#E7DED1] blur-3xl opacity-50" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-6 py-16 lg:px-10">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div className="max-w-xl">
            <p
              className="
                mb-5
                text-sm
                font-semibold
                uppercase
                tracking-[0.35em]
                text-brand
              "
            >
              Cosmogenix
            </p>

            <h1
              className="
                font-serif
                text-5xl
                leading-[1.05]
                text-[#1F1D1A]
                md:text-7xl
              "
            >
              This Care
              <br />
              Doesn&apos;t Exist Yet.
            </h1>

            <p
              className="
                mt-8
                max-w-lg
                text-lg
                leading-9
                text-[#6E6962]
              "
            >
              The page you&apos;re looking for may have been moved, renamed,
              or is no longer available. Let&apos;s guide you back to expert
              care, trusted treatments, and your Cosmogenix experience.
            </p>

            <div className="mt-12 flex flex-col md:flex-row  items-center gap-5">
              <Link
                href="/"
                className="
                group
  inline-flex
  items-center
  justify-center
  gap-3
  bg-brand
  px-8
  py-4
  rounded-lg w-full
  text-sm
  font-medium
  uppercase
  tracking-[0.2em]
  text-white
  transition-all
  duration-200
  cursor-pointer
  active:scale-95
                "
              >
                Return Home
               
              </Link>

              <Link
                href="/services"
                className="
                 inline-flex
  items-center
  justify-center
  gap-3
  border-2
  border-brand
  px-8
  py-4
  text-sm
  uppercase
  tracking-[0.2em]
  text-brand
  transition-all
  duration-200
  cursor-pointer
  rounded-lg
  font-semibold w-full
  active:scale-95
  hover:bg-white
                "
              >
                Explore Treatments
              </Link>
            </div>
          </div>

          <div className="relative">
            <div
              className="
                absolute
                inset-0
                scale-95
                rounded-[40px]
                bg-[#E9DFD2]
                blur-2xl
                opacity-70
              "
            />

            <div
              className="
                relative
                overflow-hidden
                rounded-[32px]
                border
                border-[#E7DED1]
                bg-white
                p-4
                shadow-[0_25px_80px_rgba(0,0,0,0.08)]
              "
            >
              <Image
                src="/assets/not-found.png"
                alt="Cosmogenix"
                width={900}
                height={900}
                priority
                className="
                  h-auto
                  w-full
                  rounded-[24px]
                  object-cover
                "
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}