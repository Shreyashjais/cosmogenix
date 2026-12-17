
import { ProductData } from "@/utils/interface";
import ProductGallery from "./productGallery";
import ProductInfo from "./productInfo";


interface Props {
  product: ProductData;
}

function DetailedProductContainer({ product }: Props) {

  return (
    <div className="lg:space-y-20 space-y-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-12">
        <ProductGallery images={product.images} />
        <ProductInfo product={product} />
      </div>
    </div>
  );
}

export default DetailedProductContainer;
