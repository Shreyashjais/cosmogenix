import { CALENDLY_URL } from "@/utils/endpoints";
import Link from "next/link";


function AppointmentCTA() {
  return (
    <section
      className="
        my-20
        overflow-hidden
        rounded-[40px]
        border
        border-[#E8DED6]
        bg-white
      "
    >
      <div className="max-w-4xl mx-auto px-8 py-16 text-center">
        <span
          className="
            text-xs
            uppercase
            tracking-[0.35em]
            text-brand
          "
        >
          Begin Your Journey
        </span>

        <h2
          className="
            mt-5
            text-4xl
            md:text-5xl
            font-serif
            text-[#2d2d2d]
            leading-tight
          "
        >
          Healthy Skin. Stronger Hair.
          <br />
          Timeless Confidence.
        </h2>

        <p
          className="
            max-w-2xl
            mx-auto
            mt-6
            text-[#6e7688]
            leading-8
          "
        >
          Schedule a personalized consultation with Dr. Karan Nagar and discover
          treatments tailored to your unique skin and hair goals.
        </p>

        <div
          className="
            mt-10
            flex
            flex-col
            sm:flex-row
            justify-center
            gap-4
          "
        >
        <Link
  href={CALENDLY_URL}
  target="_blank"
  rel="noopener noreferrer"
  className="
    inline-flex
    items-center
    justify-center
    gap-2
    px-8
    py-4
    rounded-xl
    font-semibold
    bg-brand
    text-white
    transition-all
    duration-200
    cursor-pointer
    active:scale-95
  "
>
  Book Consultation
</Link>

          <Link
            href="/contact"
            className="
              inline-flex
              items-center
              justify-center
              px-8
              py-4
              rounded-xl
              border-brand border-2 text-brand
             font-semibold
              transition-all
              duration-300
                            cursor-pointer
active:scale-95
              hover:bg-white
            "
          >
            Talk to Our Team
          </Link>
        </div>
      </div>
    </section>
  );
}

export default AppointmentCTA;
