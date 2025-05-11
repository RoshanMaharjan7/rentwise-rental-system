import React from "react";
import { ChevronDown, Filter, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Slider } from "@/components/ui/slider";
import { useRouter } from "next/navigation";

interface Amenity {
  id: string;
  label: string;
}

const amenitiesOptions: Amenity[] = [
  { id: "parking", label: "Parking" },
  { id: "pool", label: "Pool" },
  { id: "gym", label: "Gym" },
  { id: "elevator", label: "Elevator" },
  { id: "security", label: "Security" },
  { id: "furnished", label: "Furnished" },
  { id: "pets", label: "Pet Friendly" },
  { id: "laundry", label: "Laundry" },
];

export interface Filters {
  searchTerm: string;
  minPrice: string;
  maxPrice: string;
  location: string;
  propertyType: string;
  bedrooms: string;
  bathrooms: string;
  selectedAmenities: string[];
}

// SearchFilters component
const SearchFilters = ({
  filters,
  setFilters,
}: {
  filters: Filters;
  setFilters: (filters: Filters) => void;
}) => {
  const router = useRouter();

  // Reset filters
  const resetFilters = () => {
    setFilters({
      searchTerm: "",
      minPrice: "",
      maxPrice: "",
      location: "",
      propertyType: "",
      bedrooms: "",
      bathrooms: "",
      selectedAmenities: [],
    });
    router.replace("/properties");
  };

  // Toggle amenity
  const toggleAmenity = (amenityId: string) => {
    setFilters({
      ...filters,
      selectedAmenities: filters.selectedAmenities.includes(amenityId)
        ? filters.selectedAmenities.filter((id) => id !== amenityId)
        : [...filters.selectedAmenities, amenityId],
    });
  };

  // Apply filters
  const applyFilters = () => {
    // This function can be used to trigger any additional filtering logic
    // For now, we'll just keep the state updates
    router.replace(
      `/properties?searchTerm=${filters.searchTerm}&propertyType=${filters.propertyType}&minPrice=${filters.minPrice}&maxPrice=${filters.maxPrice}`
    );
  };

  return (
    <>
      {/* Filters - Desktop */}
      <div className="hidden lg:block w-64 space-y-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Filters</h2>
            <Button variant="ghost" size="sm" onClick={resetFilters}>
              Reset
            </Button>
          </div>

          <div className="space-y-2 w-full">
            <Label htmlFor="property-type">Property Type</Label>
            <Select
              value={filters.propertyType}
              onValueChange={(value) =>
                setFilters({
                  ...filters,
                  propertyType: value === "all" ? "" : value,
                })
              }
            >
              <SelectTrigger id="property-type" className="w-full">
                <SelectValue placeholder="All Types" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="apartment">Apartment</SelectItem>
                <SelectItem value="house">House</SelectItem>
                <SelectItem value="condo">Condominium</SelectItem>
                <SelectItem value="townhouse">Townhouse</SelectItem>
                <SelectItem value="commercial">Commercial Space</SelectItem>
                <SelectItem value="office">Office Space</SelectItem>
                <SelectItem value="room">Room</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2 mb-6">
            <div className="flex items-center justify-between">
              <Label>Price Range</Label>
              <span className="text-sm text-primary font-medium">
                NRP. {filters.minPrice} - NRP. {filters.maxPrice}
              </span>
            </div>
            {/* <Slider
              defaultValue={[0, 6000]}
              min={0}
              max={6000}
              step={100}
              value={[filters.minPrice, filters.maxPrice]}
              onValueChange={(value) =>
                setFilters({
                  ...filters,
                  minPrice: value[0],
                  maxPrice: value[1],
                })
              }
              className="[&>span:first-child]:bg-primary"
            /> */}
            <div className="flex gap-1 items-center">
              <Input
                value={filters.minPrice}
                onChange={(e) =>
                  setFilters({ ...filters, minPrice: e.target.value })
                }
                className="w-full"
              />
              -
              <Input
                value={filters.maxPrice}
                onChange={(e) =>
                  setFilters({ ...filters, maxPrice: e.target.value })
                }
                className="w-full"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="bedrooms">Bedrooms</Label>
              <Select
                value={filters.bedrooms}
                onValueChange={(value) =>
                  setFilters({
                    ...filters,
                    bedrooms: value === "any" ? "" : value,
                  })
                }
              >
                <SelectTrigger id="bedrooms" className="w-full">
                  <SelectValue placeholder="Any" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="any">Any</SelectItem>
                  <SelectItem value="0">Studio</SelectItem>
                  <SelectItem value="1">1</SelectItem>
                  <SelectItem value="2">2</SelectItem>
                  <SelectItem value="3">3</SelectItem>
                  <SelectItem value="4+">4+</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="bathrooms">Bathrooms</Label>
              <Select
                value={filters.bathrooms}
                onValueChange={(value) =>
                  setFilters({
                    ...filters,
                    bathrooms: value === "any" ? "" : value,
                  })
                }
              >
                <SelectTrigger id="bathrooms" className="w-full">
                  <SelectValue placeholder="Any" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="any">Any</SelectItem>
                  <SelectItem value="1">1</SelectItem>
                  <SelectItem value="1.5">1.5</SelectItem>
                  <SelectItem value="2">2</SelectItem>
                  <SelectItem value="2.5">2.5</SelectItem>
                  <SelectItem value="3+">3+</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Collapsible className="space-y-2">
            <div className="flex items-center justify-between">
              <Label>Amenities</Label>
              <CollapsibleTrigger asChild>
                <Button variant="ghost" size="sm">
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </CollapsibleTrigger>
            </div>
            <CollapsibleContent className="space-y-2">
              <div className="grid grid-cols-1 gap-2">
                {amenitiesOptions.map((amenity) => (
                  <div key={amenity.id} className="flex items-center space-x-2">
                    <Checkbox
                      id={`desktop-${amenity.id}`}
                      checked={filters.selectedAmenities.includes(amenity.id)}
                      onCheckedChange={() => toggleAmenity(amenity.id)}
                    />
                    <Label
                      htmlFor={`desktop-${amenity.id}`}
                      className="cursor-pointer"
                    >
                      {amenity.label}
                    </Label>
                  </div>
                ))}
              </div>
            </CollapsibleContent>
          </Collapsible>

          <Button className="w-full" onClick={applyFilters}>
            Apply Filters
          </Button>
        </div>
      </div>

      {/* Filters - Mobile */}
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="outline" className="lg:hidden mb-4">
            <Filter className="mr-2 h-4 w-4" />
            Filters
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-[300px] sm:w-[400px] px-4">
          <SheetHeader>
            <SheetTitle>Filters</SheetTitle>
          </SheetHeader>
          <div className="py-4 space-y-6">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Price Range</Label>
                <span className="text-sm">
                  ${filters.minPrice} - ${filters.maxPrice}
                </span>
              </div>
              <div className="flex gap-1 items-center">
                <Input
                  value={filters.minPrice}
                  onChange={(e) =>
                    setFilters({ ...filters, minPrice: e.target.value })
                  }
                  className="w-full"
                />
                -
                <Input
                  value={filters.maxPrice}
                  onChange={(e) =>
                    setFilters({ ...filters, maxPrice: e.target.value })
                  }
                  className="w-full"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="mobile-property-type">Property Type</Label>
              <Select
                value={filters.propertyType}
                onValueChange={(value) =>
                  setFilters({
                    ...filters,
                    propertyType: value === "all" ? "" : value,
                  })
                }
              >
                <SelectTrigger id="mobile-property-type">
                  <SelectValue placeholder="All Types" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="apartment">Apartment</SelectItem>
                  <SelectItem value="house">House</SelectItem>
                  <SelectItem value="condo">Condominium</SelectItem>
                  <SelectItem value="townhouse">Townhouse</SelectItem>
                  <SelectItem value="loft">Loft</SelectItem>
                  <SelectItem value="studio">Studio</SelectItem>
                  <SelectItem value="commercial">Commercial</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="mobile-bedrooms">Bedrooms</Label>
                <Select
                  value={filters.bedrooms}
                  onValueChange={(value) =>
                    setFilters({ ...filters, bedrooms: value })
                  }
                >
                  <SelectTrigger id="mobile-bedrooms">
                    <SelectValue placeholder="Any" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="any">Any</SelectItem>
                    <SelectItem value="0">Studio</SelectItem>
                    <SelectItem value="1">1</SelectItem>
                    <SelectItem value="2">2</SelectItem>
                    <SelectItem value="3">3</SelectItem>
                    <SelectItem value="4+">4+</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="mobile-bathrooms">Bathrooms</Label>
                <Select
                  value={filters.bathrooms}
                  onValueChange={(value) =>
                    setFilters({ ...filters, bathrooms: value })
                  }
                >
                  <SelectTrigger id="mobile-bathrooms">
                    <SelectValue placeholder="Any" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="any">Any</SelectItem>
                    <SelectItem value="1">1</SelectItem>
                    <SelectItem value="1.5">1.5</SelectItem>
                    <SelectItem value="2">2</SelectItem>
                    <SelectItem value="2.5">2.5</SelectItem>
                    <SelectItem value="3+">3+</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Amenities</Label>
              <div className="grid grid-cols-2 gap-2">
                {amenitiesOptions.map((amenity) => (
                  <div key={amenity.id} className="flex items-center space-x-2">
                    <Checkbox
                      id={`mobile-${amenity.id}`}
                      checked={filters.selectedAmenities.includes(amenity.id)}
                      onCheckedChange={() => toggleAmenity(amenity.id)}
                    />
                    <Label
                      htmlFor={`mobile-${amenity.id}`}
                      className="cursor-pointer"
                    >
                      {amenity.label}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-2">
              <Button
                variant="outline"
                className="flex-1"
                onClick={resetFilters}
              >
                Reset
              </Button>
              <Button className="flex-1 " onClick={applyFilters}>
                Apply Filters
              </Button>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
};

export default SearchFilters;
