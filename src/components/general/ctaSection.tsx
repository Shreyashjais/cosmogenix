
import { CALENDLY_URL } from "@/utils/endpoints";
import Link from "next/link";

function AppointmentCTA() {
  return (
    <section className="my-12 sm:my-16 lg:my-20 px-3 sm:px-5">
      <div
        className="
          relative
          overflow-hidden
          rounded-2xl sm:rounded-[28px]
          border border-[#E8DED6]
          bg-white
        "
      >
        <div className="relative mx-auto max-w-4xl px-5 py-14 text-center sm:px-10 sm:py-16 lg:px-16 lg:py-20">

          {/* Eyebrow */}
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-7 bg-brand" />
            <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.25em] text-brand">
              Begin Your Journey
            </span>
            <span className="h-px w-7 bg-brand" />
          </div>

          {/* Heading */}
          <h2
            className="
              mt-6
              font-header
              text-3xl sm:text-4xl lg:text-5xl
              font-semibold
              leading-[1.2]
              tracking-tight
              text-[#2d2d2d]
            "
          >
            Healthy Skin. Stronger Hair.
            <span className="block mt-1 text-brand">
              Timeless Confidence.
            </span>
          </h2>

          {/* Description */}
          <p
            className="
              mx-auto mt-6
              max-w-2xl
              text-sm sm:text-base
              leading-7 sm:leading-8
              text-[#716967]
            "
          >
            Schedule a personalized consultation with Dr. Karan Nagar
            and discover treatments tailored to your unique skin and
            hair goals.
          </p>

          {/* Buttons */}
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">

            <Link
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="
                group
                inline-flex w-full sm:w-auto
                items-center justify-center gap-2
                rounded-lg
                bg-brand
                px-7 py-3.5 sm:px-8
                text-sm font-semibold
                text-white
                transition-all duration-300
                hover:shadow-lg hover:shadow-[#b86b78]/20
                hover:-translate-y-0.5 uppercase
                active:scale-95
              "
            >
              Book Consultation
             
            </Link>

            <Link
              href="/contact"
              className="
                inline-flex w-full sm:w-auto
                items-center justify-center gap-2
                rounded-lg
                border border-[#b86b78]
                bg-white
                px-7 py-3.5 sm:px-8
                text-sm font-semibold
                text-brand
                transition-all duration-300 uppercase
                hover:bg-[#fbf6f1]
                active:scale-95
              "
            >
              Talk to Our Team
            </Link>
          </div>

        

        </div>
      </div>
    </section>
  );
}

export default AppointmentCTA;
