import { badges } from "@/utils/constant";
import InfoCard from "../general/infocard";

export default function TrustBadges() {
  
  
    return (
      <div className="grid  col-span-2  bg-[#fbf6f1] w-full h-full border border-[#e8dfd7] shadow-sm rounded-2xl p-6 grid-cols-1 lg:grid-cols-3 lg:my-10 my-4 gap-6 items-stretch">
      {badges.map((item, index) => (
        <InfoCard
          key={index}
          index={index}
          icon={item.icon}
          title={item.title}
          height={50}
          description={item.subtitle}
        />
      ))}
    </div>
    );
  }