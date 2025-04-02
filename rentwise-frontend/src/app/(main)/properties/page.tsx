"use client";

import { useSearchParams } from "next/navigation";
import React, { Suspense, useEffect, useState } from "react";
import SearchFilters, { Filters } from "@/components/property/SearchFilters";
import PropertyList from "@/components/property/property-list";
import SearchSection from "@/components/property/SearchSection";
import { useGetProperties } from "@/services/api/propertyApi";

const mockProperties = [
    {
      id: 1,
      title: "Modern Apartment in Downtown",
      description: "A beautiful apartment with modern amenities in the heart of downtown.",
      address: "123 Main St, New York, NY 10001",
      price: 1800,
      type: "apartment",
      bedrooms: 2,
      bathrooms: 1,
      area: 850,
      images: ["/placeholder.svg?height=300&width=500&text=Property+1"],
      amenities: ["wifi", "ac", "laundry", "parking"],
      featured: true,
      available: true,
      dateAdded: "2023-11-15",
    },
    {
      id: 2,
      title: "Spacious Loft with City Views",
      description: "Enjoy stunning city views from this spacious loft with high ceilings.",
      address: "456 Park Ave, New York, NY 10022",
      price: 2200,
      type: "loft",
      bedrooms: 1,
      bathrooms: 1,
      area: 950,
      images: ["/placeholder.svg?height=300&width=500&text=Property+2"],
      amenities: ["wifi", "ac", "gym", "security"],
      featured: false,
      available: true,
      dateAdded: "2023-11-10",
    },
    // ... add the rest of the properties
  ]

const PropertyPage = () => {
  const searchParams = useSearchParams();

  const [filters, setFilters] = useState<Filters>({
    searchTerm: searchParams.get("searchTerm") || "",
    location: searchParams.get("location") || "",
    propertyType: searchParams.get("propertyType") || "",
    minPrice: parseInt(searchParams.get("minPrice") || "0"),
    maxPrice: parseInt(searchParams.get("maxPrice") || "6000"),
    bedrooms: searchParams.get("bedrooms") || "",
    bathrooms: searchParams.get("bathrooms") || "",
    selectedAmenities:  [],
  });

  const [sortOption, setSortOption] = useState<string>("grid");

  useEffect(() => {
    setFilters({
      searchTerm: searchParams.get("searchTerm") || "",
      location: searchParams.get("location") || "",
      propertyType: searchParams.get("propertyType") || "",
      minPrice: parseInt(searchParams.get("minPrice") || "0"),
      maxPrice: parseInt(searchParams.get("maxPrice") || "6000"),
      bedrooms: searchParams.get("bedrooms") || "",
      bathrooms: searchParams.get("bathrooms") || "",
      selectedAmenities: [],
    });
  }, [searchParams]);


  const { data: properties, isLoading, error } = useGetProperties({ filters });

  useEffect(() => {
    console.log("properties", properties);
  }, [properties]);

  return (
    <main className="max-w-[1400px] px-4 sm:px-8 py-8 mx-auto font-poppins">
      <SearchSection filters={filters} setFilters={setFilters} />
      <section className="flex flex-col lg:flex-row gap-6 py-10">
        <SearchFilters filters={filters} setFilters={setFilters} />
        <PropertyList properties={properties?.data?.properties || []} sortOption={sortOption} setSortOption={setSortOption} />
      </section>
    </main>
  );
};

const PropertyPageWithSuspense = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <PropertyPage />
    </Suspense>
  );
};

export default PropertyPageWithSuspense;
