import React from "react";
import ProductGallery from "../product/productGallery";
import { locationImages } from "@/utils/constant";

function LocationGallery() {
  return (
    <div>
      <ProductGallery images={locationImages} />
    </div>
  );
}

export default LocationGallery;
