import { FiAward, FiHeart, FiShield } from "react-icons/fi";
import { HiOutlineSparkles } from "react-icons/hi";

const clinicLocation = {
  title: "Cosmogenix Aesthetics",
  address:
    "Gate No. 4, ARS Complex, Near Beta I, Greater Noida, Uttar Pradesh 201308",

  map: "https://www.google.com/maps?q=28.4845169,77.5075634&z=16&output=embed",
};
const clinicFeatures = [
  {
    icon: FiAward,
    title: "Expert-Led Care",
  },
  {
    icon: HiOutlineSparkles,
    title: "Advanced Technology",
  },
  {
    icon: FiHeart,
    title: "Personalized Experience",
  },
  {
    icon: FiShield,
    title: "Trusted & Safe",
  },
];

function WhyChooseClinic() {
  return (
    <section className="mt-24">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <p
            className="
              font-header
              uppercase
              tracking-[0.3em]
              text-brand font-semibold
            "
          >
            Why Cosmogenix
          </p>

          <h2
            className="
              mt-4
              font-serif
              text-5xl
              text-[#2d2d2d]
              leading-tight
            "
          >
            Science.
            <br />
            Art.
            <br />
            Confidence.
          </h2>

          <p
            className="
           text-[#6B6B6B] leading-relaxed mt-8
            "
          >
            At Cosmogenix, we combine advanced dermatology, aesthetic expertise
            and personalized care to help you achieve healthier skin, stronger
            hair and renewed confidence.
          </p>

          <div className="mt-8 space-y-6">
            {clinicFeatures.map((feature) => {
              const Icon = feature.icon;

              return (
                <div key={feature.title} className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f2dadf]">
                    <Icon size={18} className="text-brand" />
                  </div>

                  <p className="text-[#6e7688]">{feature.title}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div
          className="
            overflow-hidden
            rounded-[32px]
            border border-[#e8ddd8]
            bg-[#fbf6f1]
          "
        >
          <div className="relative h-[420px]">
            <iframe
              src={clinicLocation.map}
              width="100%"
              height="100%"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0"
            />
          </div>

          <div className="border-t border-[#efe3dd] p-8">
            <h3
              className="
                font-serif
                text-4xl
                text-[#2d2d2d]
              "
            >
              {clinicLocation.title}
            </h3>
            <p
              className="
                mt-4
                text-[#6e7688]
                leading-8
              "
            >
              {clinicLocation.address}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhyChooseClinic;
