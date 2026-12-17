import { serviceDetailedData } from "@/utils/constant";
import RelatedServiceCard from "./relatedServiceCard";

interface Props {
  services: string[];
}

function RelatedServices({
  services,
}: Props) {
  const related = serviceDetailedData.filter(
    (item) => services.includes(item.slug)
  );

  return (
    <section className="">
      <div className="mb-10">
        <h2 className="text-2xl font-serif mt-3 text-[#2d2d2d]">
          Related Treatments
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {related.map((service) => (
          <RelatedServiceCard
            key={service.id}
            service={service}
          />
        ))}
      </div>
    </section>
  );
}

export default RelatedServices;