import Banner from "./banner";
import CircularInfo from "./circularInfo";
import ProductGridSection from "./productSection";
import { getProducts } from "@/lib/shopify/products";
import { mapShopifyProduct } from "@/lib/shopify/shopifyProductsMapper";
import AboutStats from "../about/aboutStats";
import FounderSection from "../about/founderSection";
import WhyChooseCosmogenix from "../about/whyChooseCosmogenix";
import AppointmentCTA from "../general/ctaSection";
import { servicesData } from "@/utils/constant";
import ServicesSwiperSection from "./serviceSwiper";
import PlatformRating from "../reviews/platformRating";
import SectionHeader from "../general/sectionHeader";
import CategoryMarquee from "./categoriesMarquee";

async function LandingPage() {
  const shopifyProducts = await getProducts();
  const products = shopifyProducts.map(mapShopifyProduct);

  return (
    <div className="bg-[#FFF9F2]">
      <Banner
        imageSrc="/assets/banner.png"
        titleTop="Discover The"
        titleBottom="Beauty within"
        highlightText="you."
      />
      <CircularInfo />
      <ProductGridSection title="New Launches" products={products} />
      <section className="max-w-7xl mx-auto px-4 my-20">
        <WhyChooseCosmogenix/>
      </section>
      <section className="max-w-7xl mx-auto px-4 my-20">
        <ServicesSwiperSection
          title="Popular Treatments"
          services={servicesData}
        />
      </section>
      <section className="max-w-6xl mx-auto px-4 my-20">
        <FounderSection />
      </section>
      <section className="max-w-8xl mx-auto px-4 my-20 mt-10">
        <AboutStats />
      </section>
      <section className="max-w-6xl mx-auto px-4 my-20 mt-10">
      <SectionHeader title="LOVED BY THOUSANDS" />
        <PlatformRating/>
      </section>
      <section className=" mx-auto px-4 my-20 mt-10">
      <CategoryMarquee/>
      </section>
      <section className="max-w-6xl mx-auto px-4 my-20 mt-10">
        <AppointmentCTA />
      </section>
    </div>
  );
}

export default LandingPage;
