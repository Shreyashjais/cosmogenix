import { clinicExperience } from "@/utils/constant";
import Image from "next/image";
import { HiOutlineSparkles } from "react-icons/hi";

function ClinicExperience() {
  return (
    <section className="space-y-12">
      <div className="max-w-4xl mx-auto text-center">
        <p
          className="
            font-header
            uppercase
            tracking-[0.3em]
            text-brand font-semibold
          "
        >
          The Cosmogenix Experience
        </p>

        <h2
          className="
            mt-4
            font-serif
            text-4xl
            lg:text-6xl
            text-[#2d2d2d]
            leading-tight
          "
        >
          Where Science Meets
          <br />
          Luxury Care
        </h2>

        <p
          className="
            mt-8
            text-[#6e7688]
            leading-8
            max-w-3xl
            mx-auto
          "
        >
          {clinicExperience.description}
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        {clinicExperience.points.map(
          (item, index) => (
            <div
              key={item}
              className="
                rounded-[28px]
                border border-[#e8ddd8]
                p-6
                bg-[#fbf6f1]
              "
            >
              <div className="flex items-center gap-4 mb-5">
                <HiOutlineSparkles
                  className="text-brand"
                  size={18}
                />

                <div className="h-px flex-1 bg-[#e8ddd8]" />

                <span className="text-brand text-sm">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <p
                className="
                  text-[#2d2d2d]
                  leading-7
                "
              >
                {item}
              </p>
            </div>
          )
        )}
      </div>

      <div
        className="
          relative
          aspect-16/8
          rounded-[36px]
          overflow-hidden
        "
      >
        <Image
          src={clinicExperience.image}
          alt="Cosmogenix Clinic"
          fill
          className="object-cover"
        />

        <div
          className="
            absolute
            inset-0
            bg-linear-to-t
            from-black/30
            to-transparent
          "
        />

        <div
          className="
            absolute
            bottom-8
            left-8
            text-white
          "
        >
          <p className="uppercase tracking-[0.25em] text-sm">
            Cosmogenix Aesthetics
          </p>

          <h3 className="font-serif text-3xl mt-2">
            Premium Dermatology &
            Aesthetic Care
          </h3>
        </div>
      </div>
    </section>
  );
}

export default ClinicExperience;