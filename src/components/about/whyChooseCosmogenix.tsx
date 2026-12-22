
import { clinicValues } from "@/utils/constant";
import SectionHeader from "../general/sectionHeader";
import {
  HiOutlineUserGroup,
  HiOutlineCpuChip,
  HiOutlineSparkles,
  HiOutlineShieldCheck,
} from "react-icons/hi2";

const valueIcons = [
  HiOutlineUserGroup,
  HiOutlineCpuChip,
  HiOutlineSparkles,
  HiOutlineShieldCheck,
];

function WhyChooseCosmogenix() {
  return (
    <section className="w-full py-12 sm:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-6">
        <SectionHeader
          title="Why Choose Cosmogenix?"
          
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6 mt-10 lg:mt-14">
          {clinicValues.map((item, index) => {
            const Icon = valueIcons[index];

            return (
              <div
                key={item.title}
                className="
                  group relative flex flex-col
                  min-h-60 sm:min-h-67.5
                  overflow-hidden
                  rounded-2xl
                  border border-[#eadfda]
                  bg-[#fbf6f1]
                  p-6 sm:p-7
                  transition-all duration-300
                  hover:-translate-y-1
                  hover:border-[#b86b78]/40
                  hover:shadow-[0_12px_35px_rgba(184,107,120,0.10)]
                "
              >

                <div className="
                  flex h-12 w-12 items-center justify-center
                  rounded-xl
                  bg-white
                  text-brand
                  shadow-sm
                  transition-all duration-300
                  
                ">
                  <Icon size={23} strokeWidth={1.5} />
                </div>
                <div className="mt-8">
                  <h3 className="font-header text-md sm:text-lg font-bold text-[#2d2d2d] leading-snug">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#716967]">
                    {item.description}
                  </p>
                </div>
                <div className="mt-auto pt-6">
                  <div className="h-0.5 w-10 rounded-full bg-brand/50 transition-all duration-300 group-hover:w-16" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseCosmogenix;
