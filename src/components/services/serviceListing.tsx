

import Breadcrumbs from "../general/breadcrumbs";
import { servicesData} from "@/utils/constant";
import ServiceCard from "./serviceCard";

interface ServiceListingProps {
  title: string;
  href: string;
  searchPlaceholder: string;
  description?: string;
}

function ServiceListing({
  title,
  href,
  description,
}: ServiceListingProps) {


  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: title, href },
  ];

  return (
    <div className="max-w-7xl mx-auto lg:my-10 my-6 px-4 md:px-6 lg:px-8">
      <Breadcrumbs items={breadcrumbItems} />
      <div className="my-3 font-header text-[#2d2d2d] uppercase tracking-wide text-sm md:text-base">
        {description}
      </div>

      <div className="grid grid-cols-4 gap-8 my-4 lg:my-4">
        <div className="col-span-4  flex flex-col gap-6">
          <div
            className="
    mt-6
    grid
    grid-cols-1
    gap-6
    px-4
    md:grid-cols-2
    md:px-0
    xl:grid-cols-3 
  "
          >
            {servicesData.map((item, idx) => {
              return (
                <div
                  key={idx}
                  className={`
        `}
                >
                  <ServiceCard service={item} />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ServiceListing;
