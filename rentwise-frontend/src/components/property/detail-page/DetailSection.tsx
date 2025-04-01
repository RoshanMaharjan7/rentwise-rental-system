"use client";

import { useGetPropertyById } from "@/services/api/propertyApi";
import React from "react";
import { ImageGallery } from "./image-gallery";
import { BookingCard } from "./booking-card";
import LandlordInfo from "./landlord-info";
import PropertyInfo from "./property-info";
import PropertyTabs from "./property-tabs";
// DetailSection component is used to display the property details on the detail page
const DetailSection = ({ propertyId }: { propertyId: string }) => {
  const { data: property, isLoading, error } = useGetPropertyById(propertyId);

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <section className="grid gap-6 lg:grid-cols-[2fr_1fr]">
      <div className="space-y-6">
        <ImageGallery
          images={property?.data?.images}
          title={property?.data?.title}
        />

        <PropertyInfo property={property?.data} />
        <PropertyTabs property={property?.data} />
      </div>

      <div className="space-y-6">
        <BookingCard property={property?.data} />
        <LandlordInfo landlord={property?.data?.landlord} propertyTitle={property?.data?.title} />
      </div>
    </section>
  );
};

export default DetailSection;
