"use client";

import MyPropertyCard from "@/components/user/my-property-card";
import { useGetAllProperties } from "@/services/api/propertyApi";
import React from "react";

const PropertiesPage = () => {
  const { data: propertyList, isLoading } = useGetAllProperties();
  console.log("PropertyList", propertyList)

  return (
    <div className="p-6 space-y-6 font-poppins ">
      <div className="flex justify-between items-center">
        <h1 className="font-poppins font-semibold text-4xl">Properties</h1>
      </div>

      <div className="space-y-4">
        {propertyList?.data?.properties?.map((property: any) => (
          <MyPropertyCard key={property._id} property={property} />
        ))}
      </div>
    </div>
  );
};

export default PropertiesPage;
