import { IServiceTechnology } from "@/utils/interface";
import Image from "next/image";

interface Props {
  technology: IServiceTechnology;
}

function ServiceTechnology({
  technology,
}: Props) {
  return (
    <section>
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-2xl font-serif mb-6 text-[#2d2d2d] tracking-tight">
            Technology
          </h2>
          <p className="text-[#6B6B6B] leading-relaxed mb-10">
            {technology.description}
          </p>
          <div className="space-y-4">
            {technology.points.map((item) => (
              <div
                key={item}
                className="flex items-center gap-3"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-brand shrink-0" />
                <span className="text-gray-500 text-md">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative aspect-4/3 overflow-hidden rounded-xl">
          <Image
            src={technology.image}
            alt="Technology"
            fill
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}

export default ServiceTechnology;