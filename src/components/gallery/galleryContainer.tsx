import React from "react";
import SectionHeader from "../general/sectionHeader";
import ExpoCarousel from "../general/expoSwiper";
import AppointmentCTA from "../general/ctaSection";
import {
  beforeAfterImages,
  clinicImages,
  patientImages,
} from "@/utils/constant";

function GalleryContainer() {
  return (
    <main>
      <section className="container mx-auto px-4 pb-10 py-20">
        <div className="max-w-3xl">
          <p className="font-header uppercase tracking-[0.3em] text-brand font-semibold">
            Gallery
          </p>
          <h1 className="font-serif text-5xl lg:text-7xl text-[#2d2d2d] mt-4 leading-tight">
            Moments of Care
          </h1>
          <p className="mt-8 text-[#6e7688] leading-8 max-w-2xl">
            Step inside Cosmogenix and explore our clinic, patient journeys,
            treatment experiences, and real-world results that reflect our
            commitment to advanced skin and hair care.
          </p>
        </div>
      </section>
      <section className="container mx-auto mt-10 px-4 pb-24">
        <SectionHeader title="Inside Cosmogenix" />
        <div className="mt-6">
          <ExpoCarousel
            images={clinicImages}
            height="420px"
            slidesPerView={1.8}
          />
        </div>
      </section>
      <section className="container mx-auto px-4 pb-24">
        <SectionHeader title="Confidence, Rediscovered" />
        <div className="mt-6">
          <ExpoCarousel
            images={patientImages}
            height="420px"
            slidesPerView={1.8}
          />
        </div>
      </section>
      <section className="container mx-auto px-4 ">
        <SectionHeader title="Real Results" />
        <div className="mt-6">
          <ExpoCarousel
            images={beforeAfterImages}
            height="420px"
            slidesPerView={1.8}
          />
        </div>
      </section>
      <section className="container mx-auto px-4">
        <AppointmentCTA />
      </section>
    </main>
  );
}

export default GalleryContainer;
