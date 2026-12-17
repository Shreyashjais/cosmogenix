import { ServiceBenefit } from "@/utils/interface";

interface Props {
  benefits: ServiceBenefit[];
}

function ServiceBenefits({ benefits }: Props) {
  return (
    <section>
      <h2 className="text-2xl font-serif mb-4 text-[#2d2d2d] tracking-tight">
        Benefits
      </h2>

      <div className="grid md:grid-cols-2 gap-6">
        {benefits.map((item, index) => (
          <div
            key={item.title}
            className="
        bg-[#fbf6f1]
        rounded-[32px]
        p-8
        border border-[#efe3dd]
        hover:-translate-y-1
        transition-all duration-300
      "
          >
            <div className="flex items-center justify-between mb-6">
              <span
                className="
            h-12 w-12
            rounded-full
            bg-brand/10
            text-brand
            flex items-center justify-center
            font-semibold
          "
              >
                0{index + 1}
              </span>

              <div className="h-px flex-1 bg-[#e8ddd8] ml-4" />
            </div>

            <h3 className="font-header text-2xl text-[#2d2d2d] mb-3">
              {item.title}
            </h3>

            <p className="text-[#6e7688] leading-7">{item.description}</p>
          </div> 
        ))}
      </div>
    </section>
  );
}

export default ServiceBenefits;
