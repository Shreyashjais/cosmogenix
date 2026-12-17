import { ServiceData } from "@/utils/interface";
import Image from "next/image";
import { FiClock } from "react-icons/fi";
import { HiOutlineSparkles } from "react-icons/hi";
import { MdOutlineMedicalServices } from "react-icons/md";
import InfoCard from "../general/infocard";

interface Props {
  service: ServiceData;
}

function ServiceHero({ service }: Props) {
  return (
    <div className="grid md:grid-cols-2 gap-12 ">
      <div className="relative w-full h-[400px] lg:h-[450px] rounded-2xl overflow-hidden">
        <Image
          src={service.image}
          alt={service.title}
          fill
          className="object-cover"
        />
      </div>

      <div className="">
        <div className="inline-flex bg-brand/10  rounded-full py-2  mb-4 text-xs tracking-[0.3em] uppercase text-brand">
          Signature Treatment
        </div>
        <h1 className="text-3xl font-header mb-6">{service.title}</h1>
        <p className=" text-[#6B6B6B] leading-relaxed">{service.shortDescription}</p>
        <div className="grid grid-cols-1 gap-6 mt-8">
          <InfoCard
            index={1}
            icon={<FiClock size={20} />}
            title="Duration"
            description={service.duration}
          />

          <InfoCard
            index={2}
            icon={<MdOutlineMedicalServices size={20} />}
            title="Sessions"
            description={service.sessions}
          />

          <InfoCard
            index={3}
            icon={<HiOutlineSparkles size={20} />}
            title="Downtime"
            description={service.downtime}
          />
        </div>
      </div>
    </div>
  );
}

export default ServiceHero;
