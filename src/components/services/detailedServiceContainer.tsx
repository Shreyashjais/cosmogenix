import { ServiceData } from "@/utils/interface";
import FAQ from "../general/faq";
import RelatedServices from "./relatedServices";
import ServiceBenefits from "./serviceBenefits";
import ServiceHero from "./serviceHero";
import ServiceOverview from "./serviceOverview";
import ServiceProcess from "./serviceProcess";
import ServiceTechnology from "./serviceTechnology";
import ServiceReviews from "./servicesReviews";

interface Props {
  service: ServiceData;
}

function DetailedServiceContainer({ service }: Props) {
  return (
    <div className="space-y-20">
      <ServiceHero service={service} />
      <ServiceOverview
        overview={service.overview}
        idealFor={service.idealFor}
      />
      <ServiceBenefits benefits={service.benefits} />
      <ServiceTechnology technology={service.technology} />
      <ServiceProcess process={service.process} />
      <ServiceReviews
        reviews={service.reviews}
      />
      <RelatedServices services={service.relatedServices} />
      <FAQ data={service.faqs} />
    </div>
  );
}

export default DetailedServiceContainer;
