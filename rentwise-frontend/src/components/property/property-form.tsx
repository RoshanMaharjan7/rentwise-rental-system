"use client";

import React, { useState, useEffect } from "react";
import { Textarea } from "../ui/textarea";
import { useForm } from "react-hook-form";
import {
  Building,
  ImagePlus,
  Loader2,
  LoaderCircle,
  MapPin,
  Plus,
  Trash2,
} from "lucide-react";
import Link from "next/link";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Separator } from "../ui/separator";
import { Card, CardContent } from "../ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { Checkbox } from "../ui/checkbox";
import useDebounce from "@/hooks/useDebounce";
import { cn } from "@/lib/utils";
import {
  useCreateProperty,
  useUpdateProperty,
  useGetPropertyById,
} from "@/services/api/propertyApi";
import { toast } from "react-hot-toast";
import { useImageUpload } from "@/services/api/imageApi";
export interface PropertyFormData {
  _id?: string;
  title: string;
  type: "room" | "apartment" | "commercial" | "house";
  description: string;
  location: {
    title: string;
    lat: number;
    lng: number;
  };
  area: number;
  price: number;
  securityDeposit: number;
  numBedrooms: number;
  numBathrooms: number;
  numHallways: number;
  amenities: string[];
  bannerImage: string;
  images: string[];
  availability: boolean;
  negotiable: boolean;
}

const amenities = [
  { id: "parking", label: "Parking" },
  { id: "elevator", label: "Elevator" },
  { id: "gym", label: "Gym" },
  { id: "pool", label: "Pool" },
  { id: "security", label: "Security" },
  { id: "furnished", label: "Furnished" },
  { id: "ac", label: "Air Conditioning" },
  { id: "heating", label: "Heating" },
  { id: "laundry", label: "Laundry" },
  { id: "dishwasher", label: "Dishwasher" },
  { id: "balcony", label: "Balcony" },
  { id: "storage", label: "Storage" },
];

const PropertyForm = ({
  className,
  propertyId,
}: {
  className?: string;
  propertyId?: string;
}) => {
  const isEdit = propertyId ? true : false;

  const [images, setImages] = useState<string[]>([]);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [locationSearch, setLocationSearch] = useState("");
  const [locationResults, setLocationResults] = useState<
    Array<{
      display_name: string;
      lat: string;
      lon: string;
    }>
  >([]);
  const [showResults, setShowResults] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  const debouncedLocationSearch = useDebounce(locationSearch, 300);

  // API CALLS
  const { mutate: createProperty, isPending: isCreating } = useCreateProperty();
  const { mutate: updateProperty, isPending: isUpdating } = useUpdateProperty();
  const { data: property } = useGetPropertyById(propertyId as string);
  const { mutate: uploadImage, isPending: isUploading } = useImageUpload();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<PropertyFormData>();

  useEffect(() => {
    if (property?.data) {
      setValue("title", property?.data?.title);
      setValue("type", property?.data?.type);
      setValue("description", property?.data?.description);
      setValue("location", property?.data?.location);
      setValue("numBedrooms", property?.data?.numBedrooms);
      setValue("numBathrooms", property?.data?.numBathrooms);
      setValue("numHallways", property?.data?.numHallways);
      setValue("area", property?.data?.area);
      setValue("price", property?.data?.price);
      setValue("securityDeposit", property?.data?.securityDeposit);
      setValue("negotiable", property?.data?.negotiable);
      setValue("availability", property?.data?.availability);
      setValue("amenities", property?.data?.amenities);
      setValue("images", property?.data?.images);
      setValue("bannerImage", property?.data?.bannerImage);
      setSelectedAmenities(property?.data?.amenities);
      setImages(property?.data?.images);
      setLocationSearch(property?.data?.location?.title);
    }
  }, [property]);

  useEffect(() => {
    if (debouncedLocationSearch) {
      searchLocation(debouncedLocationSearch);
    } else {
      setLocationResults([]);
    }
  }, [debouncedLocationSearch]);

  const searchLocation = async (query: string) => {
    if (query.length < 3) {
      setLocationResults([]);
      return;
    }

    setIsSearching(true);
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
          query
        )}&limit=5`
      );
      const data = await response.json();
      setLocationResults(data);
      setShowResults(true);
    } catch (error) {
      console.error("Error fetching locations:", error);
    } finally {
      setIsSearching(false);
    }
  };

  const handleLocationSelect = (location: {
    display_name: string;
    lat: string;
    lon: string;
  }) => {
    setValue("location", {
      title: location.display_name,
      lat: parseFloat(location.lat),
      lng: parseFloat(location.lon),
    });
    setLocationSearch(location.display_name);
    setShowResults(false);
    setLocationResults([]);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const newImages = await Promise.all(
        Array.from(files).map(async (file) => {
          return new Promise<string>((resolve, reject) => {
            uploadImage(
              { file },
              {
                onSuccess: (data: any) => {
                  console.log("data::", data);
                  resolve(data.secure_url); // Resolving with the image URL
                },
                onError: (error: any) => {
                  toast.error(error.message || "Something went wrong");
                  reject(); // Rejecting in case of error
                },
              }
            );
          });
        })
      );

      // Only update images with the valid URLs
      setImages((prev) => [...prev, ...newImages]);
      setValue(
        "images",
        Array.from(files).map((file) => file.name)
      );
    }
  };

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const toggleAmenity = (amenityId: string) => {
    setSelectedAmenities((prev) => {
      const newAmenities = prev.includes(amenityId)
        ? prev.filter((id) => id !== amenityId)
        : [...prev, amenityId];
      setValue("amenities", newAmenities);
      return newAmenities;
    });
  };

  const onSubmit = async (data: PropertyFormData) => {
    if (isCreating || isUpdating) return;

    console.log(data);

    if (isEdit) {
      const postData = {
        ...property?.data,
        ...data,
        images: images,
        bannerImage: images[0],
      };
      updateProperty(postData, {
        onSuccess: () => {
          toast.success("Property updated successfully");
        },
        onError: (error) => {
          toast.error(error.message || "Something went wrong");
        },
      });
    } else {
      const postData = {
        ...data,
        images: images,
        bannerImage: images[0],
      };
      createProperty(postData, {
        onSuccess: () => {
          toast.success("Property created successfully");
        },
        onError: (error) => {
          toast.error(error.message || "Something went wrong");
        },
      });
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className={cn("space-y-8", className)}
    >
      {/* Basic Information */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Building className="h-5 w-5 text-primary" />
          <h2 className="text-xl font-semibold">Basic Information</h2>
        </div>
        <Separator />

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="title">Property Title</Label>
            <Input
              id="title"
              placeholder="e.g. Modern Apartment in Downtown"
              {...register("title", { required: "Property title is required" })}
            />
            {errors.title && (
              <p className="text-sm text-red-600">{errors.title.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="type">Property Type</Label>
            <Select
              value={watch("type")}
              onValueChange={(value) =>
                setValue(
                  "type",
                  value as "room" | "apartment" | "commercial" | "house"
                )
              }
            >
              <SelectTrigger className="w-full" id="type">
                <SelectValue placeholder="Select property type" />
              </SelectTrigger>
              <SelectContent>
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
        </div>

        <div className="space-y-2">
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            placeholder="Describe your property in detail..."
            className="min-h-[120px]"
            {...register("description", {
              required: "Description is required",
            })}
          />
          {errors.description && (
            <p className="text-sm text-red-600">{errors.description.message}</p>
          )}
        </div>
      </div>

      {/* Location */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <MapPin className="h-5 w-5 text-primary" />
          <h2 className="text-xl font-semibold">Location</h2>
        </div>
        <Separator />

        <div className="space-y-2">
          <Label htmlFor="location">Search Location</Label>
          <div className="relative">
            <Input
              id="location"
              placeholder="Enter location..."
              value={locationSearch}
              onChange={(e) => {
                setLocationSearch(e.target.value);
                setShowResults(true);
              }}
              onFocus={() => setShowResults(true)}
              // onBlur={() => setShowResults(false)}
              className="w-full"
            />
            {isSearching && (
              <div className="absolute right-3 top-1/2 -translate-y-1/2">
                <Loader2 className="h-4 w-4 animate-spin text-gray-500" />
              </div>
            )}
            {showResults && locationResults.length > 0 && (
              <div className="absolute z-10 mt-1 w-full rounded-md bg-white shadow-lg">
                <ul className="max-h-60 overflow-auto py-1 text-base">
                  {locationResults.map((location, index) => (
                    <li
                      key={index}
                      className="cursor-pointer px-4 py-2 hover:bg-gray-100"
                      onClick={(e) => {
                        e.preventDefault();
                        handleLocationSelect(location);
                      }}
                    >
                      {location.display_name}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          {errors.location && errors.location.title && (
            <p className="text-sm text-red-600">
              {errors.location.title.message}
            </p>
          )}
        </div>
      </div>

      {/* Details */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Building className="h-5 w-5 text-primary" />
          <h2 className="text-xl font-semibold">Property Details</h2>
        </div>
        <Separator />

        <div className="grid gap-4 sm:grid-cols-4">
          <div className="space-y-2">
            <Label htmlFor="bedrooms">Bedrooms</Label>
            <Select
              value={watch("numBedrooms")?.toString()}
              onValueChange={(value) =>
                setValue("numBedrooms", parseInt(value))
              }
            >
              <SelectTrigger className="w-full" id="bedrooms">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">1</SelectItem>
                <SelectItem value="2">2</SelectItem>
                <SelectItem value="3">3</SelectItem>
                <SelectItem value="4">4</SelectItem>
                <SelectItem value="5">5+</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="hallways">Hallways</Label>
            <Select
              value={watch("numHallways")?.toString()}
              onValueChange={(value) =>
                setValue("numHallways", parseInt(value))
              }
            >
              <SelectTrigger className="w-full" id="hallways">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">1</SelectItem>
                <SelectItem value="2">2</SelectItem>
                <SelectItem value="3">3</SelectItem>
                <SelectItem value="4">4</SelectItem>
                <SelectItem value="5">5+</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="bathrooms">Bathrooms</Label>
            <Select
              value={watch("numBathrooms")?.toString()}
              onValueChange={(value) =>
                setValue("numBathrooms", parseInt(value))
              }
            >
              <SelectTrigger className="w-full" id="bathrooms">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">1</SelectItem>
                <SelectItem value="1.5">1.5</SelectItem>
                <SelectItem value="2">2</SelectItem>
                <SelectItem value="2.5">2.5</SelectItem>
                <SelectItem value="3">3</SelectItem>
                <SelectItem value="3.5">3.5+</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="area">Area (sq ft)</Label>
            <Input
              id="area"
              type="number"
              placeholder="850"
              {...register("area", {
                required: "Area is required",
                min: { value: 0, message: "Area must be positive" },
              })}
            />
            {errors.area && (
              <p className="text-sm text-red-600">{errors.area.message}</p>
            )}
          </div>
        </div>

        {/* <div className="space-y-2">
            <Label>Availability</Label>
            <RadioGroup 
              defaultValue="immediate" 
              onValueChange={(value) => setValue('availability', value as boolean)}
            >
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value={true} id="immediate" />
                  <Label htmlFor="immediate">Available</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value={false} id="date" />
                  <Label htmlFor="date">Not Available</Label>
                </div>
              </div>
            </RadioGroup>
          </div> */}

        <div className="space-y-2">
          <Label>Amenities</Label>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
            {amenities.map((amenity) => (
              <div key={amenity.id} className="flex items-center space-x-2">
                <Checkbox
                  id={amenity.id}
                  checked={selectedAmenities.includes(amenity.id)}
                  onCheckedChange={() => toggleAmenity(amenity.id)}
                />
                <Label htmlFor={amenity.id} className="cursor-pointer">
                  {amenity.label}
                </Label>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Pricing */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Building className="h-5 w-5 text-primary" />
          <h2 className="text-xl font-semibold">Pricing & Terms</h2>
        </div>
        <Separator />

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="rent">Monthly Rent ($)</Label>
            <Input
              id="rent"
              type="number"
              placeholder="1500"
              {...register("price", {
                required: "Monthly rent is required",
                min: { value: 0, message: "Rent must be positive" },
              })}
            />
            {errors.price && (
              <p className="text-sm text-red-600">{errors.price.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="deposit">Security Deposit ($)</Label>
            <Input
              id="deposit"
              type="number"
              placeholder="1500"
              {...register("securityDeposit", {
                required: "Security deposit is required",
                min: { value: 0, message: "Deposit must be positive" },
              })}
            />
            {errors.securityDeposit && (
              <p className="text-sm text-red-600">
                {errors.securityDeposit.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="negotiable">Negotiable</Label>
            <Select
              value={watch("negotiable")?.toString()}
              onValueChange={(value) =>
                setValue("negotiable", value === "true" ? true : false)
              }
            >
              <SelectTrigger className="w-full" id="negotiable">
                <SelectValue placeholder="Negotiable Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="true">Yes</SelectItem>
                <SelectItem value="false">No</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="availability">Availability</Label>
            <Select
              value={watch("availability")?.toString()}
              onValueChange={(value) =>
                setValue("availability", value === "true" ? true : false)
              }
            >
              <SelectTrigger className="w-full" id="availability">
                <SelectValue placeholder="Availability Status" />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="true">Available</SelectItem>
                <SelectItem value="false">Not Available</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Images */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <ImagePlus className="h-5 w-5 text-primary" />
          <h2 className="text-xl font-semibold">Property Images</h2>
        </div>
        <Separator />

        <div className="space-y-4">
          <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-8 border-primary/30 bg-primary/5">
            {isUploading ? (
              <Loader2 className="h-6 w-6 animate-spin text-primary" />
            ) : (
              <>
                <ImagePlus className="mb-4 h-10 w-10 text-primary/60" />
                <div className="space-y-2 text-center">
                  <h3 className="text-lg font-medium">
                    Upload Property Images
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Drag and drop your images here or click to browse
                  </p>
                </div>
                <Input
                  id="images"
                  type="file"
                  accept="image/*"
                  multiple
                  className="mt-4 w-full max-w-xs cursor-pointer"
                  onChange={handleImageUpload}
                />
              </>
            )}
          </div>

          {images.length > 0 && (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
              {images.map((image, index) => (
                <Card key={index} className="overflow-hidden">
                  <CardContent className="p-0">
                    <div className="relative aspect-square">
                      <img
                        src={image || "/placeholder.svg"}
                        alt={`Property image ${index + 1}`}
                        className="h-full w-full object-cover"
                      />
                      <Button
                        variant="destructive"
                        size="icon"
                        className="absolute right-2 top-2 h-6 w-6"
                        onClick={() => removeImage(index)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Submit */}
      <div className="flex justify-end space-x-4">
        <Button variant="outline" type="button" asChild>
          <Link href="/dashboard">Cancel</Link>
        </Button>
        <Button type="submit" disabled={isCreating || isUpdating}>
          {isCreating || isUpdating ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Saving...
            </>
          ) : (
            <>
              <Plus className="mr-2 h-4 w-4" />
              {isEdit ? "Update Property" : "Add Property"}{" "}
              {isCreating || isUpdating ? (
                <LoaderCircle className="ml-2 h-4 w-4 animate-spin" />
              ) : (
                ""
              )}
            </>
          )}
        </Button>
      </div>
    </form>
  );
};

export default PropertyForm;
