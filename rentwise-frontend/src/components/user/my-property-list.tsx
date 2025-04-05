"use client";

import { useGetMyProperties } from "@/services/api/userApi";
import React from "react";
import MyPropertyCard from "./my-property-card";

const MyPropertyList = () => {
  // Fetching my properties using the custom hook
  const { data: myProperties, isLoading } = useGetMyProperties();

  return (
    <div className="space-y-4">
      {myProperties?.data?.map((property: any) => (
        <MyPropertyCard key={property._id} property={property} />
      ))}
    </div>
  );
};

export default MyPropertyList;
