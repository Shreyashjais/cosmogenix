import { clinicValues } from "@/utils/constant";
import SectionHeader from "../general/sectionHeader";


function WhyChooseCosmogenix() {
  return (
    <section>
      
      <SectionHeader title="Why Choose Cosmogenix?"/>

      <div className="grid md:grid-cols-4 gap-6 mt-12">
        {clinicValues.map((item, index) => (
          <div
            key={item.title}
            className="
              border border-[#e8ddd8]
              rounded-lg
              p-8
            "
          >
            <span className="text-brand">
              {String(index + 1).padStart(2, "0")}
            </span>

            <h3 className="font-serif text-2xl mt-6">
              {item.title}
            </h3>

            <p className="mt-4 text-[#6e7688]">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default WhyChooseCosmogenix;