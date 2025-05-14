"use client";

import { useSearchParams } from "next/navigation";
import React, { Suspense, useEffect, useState } from "react";
import SearchFilters, { Filters } from "@/components/property/SearchFilters";
import PropertyList from "@/components/property/property-list";
import SearchSection from "@/components/property/SearchSection";
import { useGetProperties } from "@/services/api/propertyApi";

// Mock properties data for demonstration purposes
const mockProperties = [
  {
    id: 1,
    title: "Modern Apartment in Downtown",
    description:
      "A beautiful apartment with modern amenities in the heart of downtown.",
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
    description:
      "Enjoy stunning city views from this spacious loft with high ceilings.",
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
  // Additional properties can be added here
];

const PropertyPage = () => {
  // Fetch search parameters from the URL (query string)
  const searchParams = useSearchParams();

  // State to manage filters based on URL search params
  const [filters, setFilters] = useState<Filters>({
    searchTerm: searchParams.get("searchTerm") || "",
    location: searchParams.get("location") || "",
    propertyType: searchParams.get("propertyType") || "",
    minPrice: searchParams.get("minPrice") || "0",
    maxPrice: searchParams.get("maxPrice") || "",
    bedrooms: searchParams.get("bedrooms") || "",
    bathrooms: searchParams.get("bathrooms") || "",
    selectedAmenities: [], // Initially no amenities selected
  });

  // State to manage the sorting option (e.g., grid view or list view)
  const [sortOption, setSortOption] = useState<string>("grid");

  // Update the filters state when searchParams change (i.e., URL changes)
  useEffect(() => {
    setFilters({
      searchTerm: searchParams.get("searchTerm") || "",
      location: searchParams.get("location") || "",
      propertyType: searchParams.get("propertyType") || "",
      minPrice: searchParams.get("minPrice") || "0",
      maxPrice: searchParams.get("maxPrice") || "",
      bedrooms: searchParams.get("bedrooms") || "",
      bathrooms: searchParams.get("bathrooms") || "",
      selectedAmenities: [],
    });
  }, [searchParams]);

  // Fetch properties using filters
  const { data: properties, isLoading, error } = useGetProperties({ filters });

  // Log properties when fetched for debugging purposes
  useEffect(() => {
    console.log("properties", properties);
  }, [properties]);

  return (
    <main className="max-w-[1400px] px-4 sm:px-8 py-8 mx-auto font-poppins">
      {/* SearchSection component to manage user input for filters */}
      <SearchSection filters={filters} setFilters={setFilters} />

      <section className="flex flex-col lg:flex-row gap-6 py-10">
        {/* SearchFilters component to display filter options */}
        <SearchFilters filters={filters} setFilters={setFilters} />

        {/* PropertyList component to display the list of filtered properties */}
        <PropertyList
          properties={properties?.data?.properties || []} // Pass filtered properties
          sortOption={sortOption} // Pass current sort option
          setSortOption={setSortOption} // Set sort option handler
          isLoading={isLoading} // Pass loading state
        />
      </section>
    </main>
  );
};

// PropertyPageWithSuspense component to handle async data loading with fallback UI
const PropertyPageWithSuspense = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <PropertyPage />
    </Suspense>
  );
};

export default PropertyPageWithSuspense;
