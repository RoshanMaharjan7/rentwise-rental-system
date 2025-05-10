"use client";

import { useGetPropertyById } from "@/services/api/propertyApi";
import React from "react";
import { ImageGallery } from "./image-gallery";
import { BookingCard } from "./booking-card";
import LandlordInfo from "./landlord-info";
import PropertyInfo from "./property-info";
import PropertyTabs from "./property-tabs";
import { LoaderCircle } from "lucide-react";
// DetailSection component is used to display the property details on the detail page
const DetailSection = ({ propertyId }: { propertyId: string }) => {
  const { data: property, isLoading, error } = useGetPropertyById(propertyId);

  if (isLoading) return <div className="flex items-center justify-center w-full h-[80vh]">
  <LoaderCircle className="h-20 w-20 animate-spin text-muted-foreground" />
</div>;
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
