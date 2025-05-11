"use client";
import { MapPin, Star, User } from "lucide-react";
import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// PropertyTabs component is used to display the property tabs on the detail page
const PropertyTabs = ({ property }: { property: any }) => {
  const mapSrc = `https://maps.google.com/maps?q=${property?.location?.lat},${property?.location?.lng}&hl=en&z=14&output=embed`;

  return (
    <Tabs defaultValue="description" className="w-full">
      <TabsList className="grid w-full grid-cols-4 bg-secondary">
        <TabsTrigger
          value="description"
          className="data-[state=active]:bg-theme hover:cursor-pointer data-[state=active]:text-primary-foreground"
        >
          Description
        </TabsTrigger>
        <TabsTrigger
          value="amenities"
          className="data-[state=active]:bg-theme hover:cursor-pointer data-[state=active]:text-primary-foreground"
        >
          Amenities
        </TabsTrigger>
        <TabsTrigger
          value="location"
          className="data-[state=active]:bg-theme hover:cursor-pointer data-[state=active]:text-primary-foreground"
        >
          Location
        </TabsTrigger>
      </TabsList>
      <TabsContent value="description" className="mt-4 space-y-4">
        <p className="whitespace-pre-line text-sm leading-relaxed">
          {formatDescription(property?.description)}
        </p>
      </TabsContent>
      <TabsContent value="amenities" className="mt-4">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {property?.amenities?.map((amenity: string) => (
            <div key={amenity} className="flex items-center gap-2">
              <span>{amenity}</span>
            </div>
          ))}
        </div>
      </TabsContent>
      <TabsContent value="location" className="mt-4 space-y-4">
        <div className="aspect-video overflow-hidden rounded-lg bg-muted">
          <iframe
            width="100%"
            height="100%"
            frameBorder="0"
            style={{ border: 0 }}
            src={mapSrc}
            allowFullScreen
            aria-hidden="false"
          ></iframe>
        </div>
      </TabsContent>
    </Tabs>
  );
};

export default PropertyTabs;

// Helper function to format description to BHK format
const formatDescription = (description: string) => {
  if (!description) return null;

  // Example logic for converting description into BHK format
  const bhkRegex = /(\d+)\s*(BHK|bhk)/g; // Matches patterns like '2 BHK', '3 bhk', etc.

  // Replace found BHK patterns with more readable ones (e.g., '2 Bedroom, 1 Hall, 1 Kitchen')
  const formattedDescription = description.replace(bhkRegex, (match, num) => {
    const bhk = parseInt(num);
    const bedrooms = bhk > 0 ? `${bhk} Bedroom` : "";
    const hall = bhk > 1 ? `1 Hall` : "";
    const kitchen = bhk > 1 ? `1 Kitchen` : "";

    return `${bedrooms}${hall ? `, ${hall}` : ""}${
      kitchen ? `, ${kitchen}` : ""
    }`;
  });

  // Split the description at each newline and map each part to a string with <br />
  return formattedDescription.split("\n").map((line, index) => (
    <React.Fragment key={index}>
      {line}
      <br />
    </React.Fragment>
  ));
};
