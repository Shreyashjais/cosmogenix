import { aboutStats } from "@/utils/constant";


function AboutStats() {
  return (
    <section
      className="
      bg-[#fbf6f1]
      border border-[#e8ddd8]
      rounded-[32px]
      p-8
    "
    >
      <div className="grid md:grid-cols-4 divide-x divide-[#e8ddd8]">
        {aboutStats.map((item) => (
          <div
            key={item.label}
            className="text-center px-6"
          >
            <h3 className="font-serif text-5xl text-[#2d2d2d]">
              {item.value}
            </h3>

            <p className="mt-3 text-[#6e7688]">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default AboutStats;