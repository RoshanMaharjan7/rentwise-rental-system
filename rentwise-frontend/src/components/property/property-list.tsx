"use client";

import { useState } from "react";
import { ArrowUpDown, ChevronDown, Grid3X3, Home, List, LoaderCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Separator } from "@/components/ui/separator";
import { PropertyCard } from "@/components/property/property-card";

// PropertyList component
const PropertyList = ({
  properties,
  sortOption,
  setSortOption,
  isLoading,
}: {
  properties: any;
  sortOption: string;
  setSortOption: (sortOption: string) => void;
  isLoading: boolean
}) => {
  // State for view mode
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  // Reset filters
  const resetFilters = () => {
    // Implement your reset filters logic here
    console.log("Resetting filters");
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center w-full h-[400px]">
        <LoaderCircle className="h-20 w-20 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="flex-1 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-sm text-muted-foreground">
            Showing <span className="font-medium">{properties.length}</span>{" "}
            properties
          </p>
        </div>
        <div className="flex items-center gap-4">

          <div className="flex items-center border rounded-md">
            <Button
              variant={viewMode === "grid" ? "default" : "ghost"}
              size="icon"
              className="rounded-none rounded-l-md"
              onClick={() => setViewMode("grid")}
            >
              <Grid3X3 className="h-4 w-4" />
              <span className="sr-only">Grid view</span>
            </Button>
            <Separator orientation="vertical" className="h-6" />
            <Button
              variant={viewMode === "list" ? "default" : "ghost"}
              size="icon"
              className="rounded-none rounded-r-md"
              onClick={() => setViewMode("list")}
            >
              <List className="h-4 w-4" />
              <span className="sr-only">List view</span>
            </Button>
          </div>
        </div>
      </div>

      {properties.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-8 text-center">
          <Home className="mb-4 h-12 w-12 text-muted-foreground" />
          <h3 className="text-lg font-medium">No properties found</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Try adjusting your search or filter criteria
          </p>
          <Button variant="outline" className="mt-4" onClick={resetFilters}>
            Reset Filters
          </Button>
        </div>
      ) : viewMode === "grid" ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {properties.map((property: any) => (
            <PropertyCard
              key={property._id}
              property={property}
              viewMode="grid"
            />
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {properties.map((property: any) => (
            <PropertyCard
              key={property._id}
              property={property}
              viewMode="list"
            />
          ))}
        </div>
      )}


    </div>
  );
}

export default PropertyList;
