"use client";

import React, { useState, useEffect, useRef } from "react";
import { Textarea } from "../ui/textarea";
import { useForm } from "react-hook-form";
import {
  Building,
  ImagePlus,
  Info,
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
import {
  MapContainer,
  TileLayer,
  Marker,
  useMapEvents,
  useMap,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../ui/tooltip";
import { useRouter } from "next/navigation";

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

  const router = useRouter();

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
  const [selectedLocation, setSelectedLocation] = useState<
    [number, number] | null
  >(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<
    Array<{
      place_name: string;
      center: [number, number];
    }>
  >([]);
  const mapRef = useRef<L.Map>(null);

  // Kathmandu coordinates
  const KATHMANDU_COORDS: [number, number] = [27.7172, 85.324];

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
    reset,
  } = useForm<PropertyFormData>();

  // Custom marker icon
  const customIcon = new L.Icon({
    iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
  });

  // Add search control to map
  useEffect(() => {
    if (!mapRef.current || typeof window === "undefined") return;

    // Remove existing search control if any
    const existingControl = document.querySelector(".maplibregl-ctrl-geocoder");
    if (existingControl) {
      existingControl.remove();
    }

    // Load MapTiler scripts
    const loadMapTiler = () => {
      return new Promise<void>((resolve, reject) => {
        // Load MapTiler GL JS
        const script = document.createElement("script");
        script.src =
          "https://cdn.maptiler.com/maplibregl-js/v2.4.0/maplibregl.js";
        script.async = true;
        script.onload = () => {
          const style = document.createElement("link");
          style.href =
            "https://cdn.maptiler.com/maplibregl-js/v2.4.0/maplibregl.css";
          style.rel = "stylesheet";
          document.head.appendChild(style);

          // Load MapTiler Geocoder
          const geocoderScript = document.createElement("script");
          geocoderScript.src =
            "https://cdn.maptiler.com/maplibregl-geocoder/v2.0.0/maplibregl-geocoder.js";
          geocoderScript.async = true;
          geocoderScript.onload = () => {
            const geocoderStyle = document.createElement("link");
            geocoderStyle.href =
              "https://cdn.maptiler.com/maplibregl-geocoder/v2.0.0/maplibregl-geocoder.css";
            geocoderStyle.rel = "stylesheet";
            document.head.appendChild(geocoderStyle);

            // Initialize geocoder
            const geocoder = new (window as any).maplibregl.Geocoder({
              accessToken: "NDag4CduMQAzO9ZY6KuJ",
              mapboxgl: (window as any).maplibregl,
              placeholder: "Search for a place...",
              marker: false,
              map: mapRef.current,
            });

            // Add geocoder to map
            mapRef.current?.addControl(geocoder);

            // Handle geocoder results
            geocoder.on("result", (e: any) => {
              const result = e.result;
              const [lng, lat] = result.center;
              setSelectedLocation([lat, lng]);
              setValue("location", {
                title: result.place_name,
                lat: lat,
                lng: lng,
              });
              setSearchQuery(result.place_name);

              // Center map on selected location with animation
              if (mapRef.current) {
                mapRef.current.setView([lat, lng], 15, {
                  animate: true,
                  duration: 1,
                });
              }
            });

            // Handle geocoder clear
            geocoder.on("clear", () => {
              setSelectedLocation(null);
              setSearchQuery("");
              setValue("location", {
                title: "",
                lat: KATHMANDU_COORDS[0],
                lng: KATHMANDU_COORDS[1],
              });
            });

            resolve();
          };
          geocoderScript.onerror = reject;
          document.head.appendChild(geocoderScript);
        };
        script.onerror = reject;
        document.head.appendChild(script);
      });
    };

    loadMapTiler().catch((error) => {
      console.error("Error loading MapTiler:", error);
    });

    // Cleanup function
    return () => {
      const existingControl = document.querySelector(
        ".maplibregl-ctrl-geocoder"
      );
      if (existingControl) {
        existingControl.remove();
      }
    };
  }, [mapRef.current]);

  // Update LocationMarker component
  const LocationMarker = () => {
    const map = useMap();

    useMapEvents({
      async click(e) {
        const { lat, lng } = e.latlng;
        setSelectedLocation([lat, lng]);

        // Reverse geocode to get place name
        try {
          const response = await fetch(
            `https://api.maptiler.com/geocoding/${lng},${lat}.json?key=NDag4CduMQAzO9ZY6KuJ`
          );
          const data = await response.json();

          const placeName =
            data.features?.[0]?.place_name ||
            `${lat.toFixed(6)}, ${lng.toFixed(6)}`;

          setValue("location", {
            title: placeName,
            lat: lat,
            lng: lng,
          });
          setSearchQuery(placeName);

          // Center map on clicked location with animation
          map.setView([lat, lng], 15, {
            animate: true,
            duration: 1,
          });
        } catch (error) {
          console.error("Error getting place name:", error);
          setValue("location", {
            title: `${lat.toFixed(6)}, ${lng.toFixed(6)}`,
            lat: lat,
            lng: lng,
          });
        }
      },
    });

    return selectedLocation ? (
      <Marker position={selectedLocation} icon={customIcon} />
    ) : null;
  };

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
      setSearchQuery(property?.data?.location?.title);
      if (property?.data?.location?.lat && property?.data?.location?.lng) {
        setSelectedLocation([
          property.data.location.lat,
          property.data.location.lng,
        ]);
      }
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
    if (!files) return;

    const validImageTypes = [
      "image/jpeg",
      "image/png",
      "image/gif",
      "image/webp",
    ];

    const imageFiles = Array.from(files).filter((file) => {
      if (!validImageTypes.includes(file.type)) {
        toast.error(`${file.name} is not a valid image file`);
        return false;
      }
      return true;
    });

    if (imageFiles.length === 0) return;

    const newImages = await Promise.all(
      imageFiles.map(
        (file) =>
          new Promise<string>((resolve, reject) => {
            uploadImage(
              { file },
              {
                onSuccess: (data: any) => {
                  resolve(data.secure_url); // Resolving with the image URL
                },
                onError: (error: any) => {
                  toast.error(error.message || "Something went wrong");
                  reject();
                },
              }
            );
          })
      )
    );

    // Only update images with the valid URLs
    setImages((prev) => [...prev, ...newImages]);
    setValue(
      "images",
      imageFiles.map((file) => file.name)
    );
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

  const searchPlaces = async (query: string) => {
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }

    setIsSearching(true);
    try {
      const response = await fetch(
        `https://api.maptiler.com/geocoding/${encodeURIComponent(
          query
        )}.json?key=NDag4CduMQAzO9ZY6KuJ&limit=5`
      );
      const data = await response.json();
      setSearchResults(data.features || []);
    } catch (error) {
      console.error("Error searching places:", error);
      toast.error("Failed to search places");
    } finally {
      setIsSearching(false);
    }
  };

  const handlePlaceSelect = (place: {
    place_name: string;
    center: [number, number];
  }) => {
    setSelectedLocation(place.center);
    setValue("location", {
      title: place.place_name,
      lat: place.center[1],
      lng: place.center[0],
    });
    setSearchQuery(place.place_name);
    setSearchResults([]);

    // Center map on selected location
    if (mapRef.current) {
      mapRef.current.setView([place.center[1], place.center[0]], 15);
    }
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
          reset();
          setSearchQuery("");
          setImages([]);
          router.push("/properties");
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
              defaultValue={watch("type")}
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

        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Search Location</Label>
            <div className="relative">
              <Input
                placeholder="Search for a place..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  searchPlaces(e.target.value);
                }}
                className="w-full"
              />
              {isSearching && (
                <div className="absolute right-3 top-1/2 -translate-y-1/2">
                  <Loader2 className="h-4 w-4 animate-spin text-gray-500" />
                </div>
              )}
              {searchResults.length > 0 && (
                <div className="absolute z-[1001] mt-1 w-full rounded-md bg-white shadow-lg">
                  <ul className="max-h-60 overflow-auto py-1 text-base">
                    {searchResults.map((place, index) => (
                      <li
                        key={index}
                        className="cursor-pointer px-4 py-2 hover:bg-gray-100"
                        onClick={() => handlePlaceSelect(place)}
                      >
                        {place.place_name}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label>Select Location on Map</Label>
            <div className="h-[400px] w-full rounded-lg overflow-hidden border relative">
              <MapContainer
                center={selectedLocation || KATHMANDU_COORDS}
                zoom={13}
                style={{ height: "100%", width: "100%", zIndex: 10 }}
                ref={mapRef}
              >
                <TileLayer
                  url="https://api.maptiler.com/maps/streets-v2/{z}/{x}/{y}.png?key=NDag4CduMQAzO9ZY6KuJ"
                  attribution='<a href="https://www.maptiler.com/copyright/" target="_blank">&copy; MapTiler</a> <a href="https://www.openstreetmap.org/copyright" target="_blank">&copy; OpenStreetMap contributors</a>'
                />
                <LocationMarker />
              </MapContainer>
            </div>
            {selectedLocation && (
              <p className="text-sm text-muted-foreground">
                Selected location:{" "}
                {searchQuery ||
                  `${selectedLocation[0].toFixed(
                    6
                  )}, ${selectedLocation[1].toFixed(6)}`}
              </p>
            )}
            {errors.location && errors.location.title && (
              <p className="text-sm text-red-600">
                {errors.location.title.message}
              </p>
            )}
          </div>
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
              defaultValue={watch("numBedrooms")?.toString()}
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
              defaultValue={watch("numHallways")?.toString()}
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
              defaultValue={watch("numBathrooms")?.toString()}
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
                <SelectItem value="2">2</SelectItem>
                <SelectItem value="3">3</SelectItem>
                <SelectItem value="4">4</SelectItem>
                <SelectItem value="5">5+</SelectItem>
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
            <Label htmlFor="rent">
              Monthly Rent (NRP.)
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger type="button">
                    <Info size={20} />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>The amount should be paid monthly by the tenant.</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </Label>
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
            <Label htmlFor="deposit">
              Security Deposit (NRP.){" "}
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger type="button">
                    <Info size={20} />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>
                      The security deposit will be refunded if the house is left
                      in satisfactory condition
                    </p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </Label>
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
