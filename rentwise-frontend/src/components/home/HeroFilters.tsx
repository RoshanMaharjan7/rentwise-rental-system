"use client";

import React, { useState } from "react";
import { Button } from "../ui/button";
import { Search } from "lucide-react";
import { useRouter } from "next/navigation";

const HeroFilters = () => {
  const [filters, setFilters] = useState({
    searchTerm: "",
    propertyType: "",
    minPrice: "",
    maxPrice: "",
  });

  const router = useRouter();

  // Function to handle search button click
  const handleSearch = () => {
    router.push(
      `/properties?searchTerm=${filters.searchTerm}&propertyType=${filters.propertyType}&minPrice=${filters.minPrice}&maxPrice=${filters.maxPrice}`
    );
    // Reset filters after search
    setFilters({
      searchTerm: "",
      propertyType: "",
      minPrice: "",
      maxPrice: "",
    });
  };
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium">Location</label>
          <input
            type="text"
            placeholder="City, neighborhood..."
            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
            value={filters.searchTerm}
            onChange={(e) =>
              setFilters({ ...filters, searchTerm: e.target.value })
            }
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">Property Type</label>
          <select
            value={filters.propertyType}
            onChange={(e) =>
              setFilters({
                ...filters,
                propertyType: e.target.value === "any" ? "" : e.target.value,
              })
            }
            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
          >
            <option value="any">Any</option>
            <option value="apartment">Apartment</option>
            <option value="house">House</option>
            <option value="commercial">Commercial</option>
          </select>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium">Min Price</label>
          <input
            placeholder="NPR. 0"
            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
            onChange={(e) =>
              setFilters({ ...filters, minPrice: e.target.value })
            }
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">Max Price</label>
          <input
            type="number"
            placeholder="NPR. 5000"
            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
            onChange={(e) =>
              setFilters({ ...filters, maxPrice: e.target.value })
            }
          />
        </div>
      </div>
      <Button onClick={handleSearch} className="w-full gap-1.5">
        <Search className="h-4 w-4" />
        Search Properties
      </Button>
    </div>
  );
};

export default HeroFilters;
