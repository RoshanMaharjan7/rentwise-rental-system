"use client";

import { useGetMyProperties } from "@/services/api/userApi";
import React from "react";
import MyPropertyCard from "./my-property-card";
import { PlusCircle } from "lucide-react";
import Link from "next/link";

const MyPropertyList = () => {
  const { data: myProperties, isLoading } = useGetMyProperties();
  const properties = myProperties?.data;

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-10 text-gray-500 text-lg">
        Loading your properties...
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {properties && properties.length > 0 ? (
        properties.map((property: any) => (
          <MyPropertyCard key={property._id} property={property} />
        ))
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center text-gray-600 bg-gray-50 rounded-xl border border-dashed border-gray-300">
          <PlusCircle className="w-12 h-12 mb-4 text-gray-400" />
          <p className="text-lg font-semibold mb-2">No properties listed yet</p>
          <p className="text-sm mb-4">Start by adding your first property to showcase your space.</p>
          <Link
            href="/properties/list"
            className="px-4 py-2 bg-theme text-white rounded  transition"
          >
            Add Property
          </Link>
        </div>
      )}
    </div>
  );
};

export default MyPropertyList;
