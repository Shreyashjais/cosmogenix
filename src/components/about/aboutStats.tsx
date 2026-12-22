
import { aboutStats } from "@/utils/constant";

function AboutStats() {
  return (
    <section className="w-full py-8 sm:py-12">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-2xl border border-[#eadfda] bg-[#fbf6f1] px-5 py-10 sm:px-8 sm:py-12 lg:px-12">
        <div className="relative grid grid-cols-2 gap-y-10 md:grid-cols-4 md:gap-y-0">
          {aboutStats.map((item, index) => (
            <div
              key={item.label}
              className={`
                relative flex flex-col items-center justify-center text-center
                px-3 sm:px-6
                ${index % 2 === 0 ? "border-r border-[#eadfda] md:border-r-0" : ""}
                ${index < 2 ? "border-b border-[#eadfda] pb-8 md:border-b-0 md:pb-0" : "pt-2 md:pt-0"}
                ${index !== 0 && index !== 2 ? "md:border-l md:border-[#eadfda]" : ""}
              `}
            >
              <h3 className="font-header text-3xl font-semibold tracking-tight text-[#2d2d2d] sm:text-4xl lg:text-5xl">
                {item.value}
              </h3>
              <span className="mt-3 h-0.5 w-8 rounded-full bg-brand" />
              <p className="mt-3 max-w-45 text-[11px] font-medium uppercase tracking-[0.12em] leading-relaxed text-[#716967] sm:text-xs sm:tracking-[0.15em]">
                {item.label}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default AboutStats;
