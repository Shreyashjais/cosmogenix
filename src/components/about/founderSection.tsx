import { founderData } from "@/utils/constant";
import Image from "next/image";

function FounderSection() {
  return (
    <section>
      <div className="grid lg:grid-cols-[420px_1fr] gap-20 ">
        <div className="flex justify-center lg:justify-start">
          <div
            className="
              relative
              w-full
              max-w-[380px]
              aspect-4/5
              rounded-xl h-[400px]
              overflow-hidden
              border border-[#e8ddd8]
            "
          >
            <Image
              src={founderData.image}
              alt={founderData.name}
              fill
              className="object-cover"
            />
          </div>
        </div>

        <div>
          <p
            className="
              font-header
              uppercase
              tracking-[0.3em]
              text-brand font-semibold
            "
          >
            Our Founder
          </p>

          <h2
            className="
              font-serif
              text-4xl
              lg:text-5xl
              text-[#2d2d2d]
              mt-4
            "
          >
            {founderData.name}
          </h2>

          <p
            className="
              text-[#6e7688]
              mt-3
              text-lg
            "
          >
            {founderData.designation}
          </p>

          <p
            className="
              mt-6
              text-[#6e7688]
              leading-8
            "
          >
            {founderData.description}
          </p>

          <div className="mt-6 grid md:grid-cols-2 gap-4">
            {founderData.qualifications.map((item) => (
              <div
                key={item}
                className="
        border border-[#e8ddd8]
        px-4 py-1.5
        bg-[#fbf6f1]"
              >
                <p
                  className="
          text-[#2d2d2d]
          leading-relaxed
        "
                >
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default FounderSection;
