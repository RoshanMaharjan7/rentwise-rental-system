"use client";

import { useState } from "react";
import { ArrowUpDown, ChevronDown, Grid3X3, Home, List } from "lucide-react";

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
}: {
  properties: any;
  sortOption: string;
  setSortOption: (sortOption: string) => void;
}) => {
  // State for view mode
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  // Reset filters
  const resetFilters = () => {
    // Implement your reset filters logic here
    console.log("Resetting filters");
  };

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
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="gap-1">
                <ArrowUpDown className="h-4 w-4" />
                Sort by
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setSortOption("featured")}>
                Featured
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setSortOption("price-low")}>
                Price: Low to High
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setSortOption("price-high")}>
                Price: High to Low
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setSortOption("newest")}>
                Newest
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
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

      {/* Pagination */}
      <div className="flex items-center justify-center space-x-2">
        <Button variant="outline" size="icon" disabled>
          <ChevronDown className="h-4 w-4 rotate-90" />
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="h-8 w-8 bg-primary text-primary-foreground"
        >
          1
        </Button>
        <Button variant="ghost" size="sm" className="h-8 w-8">
          2
        </Button>
        <Button variant="ghost" size="sm" className="h-8 w-8">
          3
        </Button>
        <Button variant="ghost" size="sm" className="h-8 w-8">
          4
        </Button>
        <Button variant="ghost" size="sm" className="h-8 w-8">
          5
        </Button>
        <Button variant="outline" size="icon">
          <ChevronDown className="h-4 w-4 -rotate-90" />
        </Button>
      </div>
    </div>
  );
}

export default PropertyList;
