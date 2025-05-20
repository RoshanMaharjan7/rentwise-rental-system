import React from "react";
import { Card, CardTitle } from "../ui/card";
import Link from "next/link";
import { Badge } from "../ui/badge";
import { Building, Home, MapPin, Pencil } from "lucide-react";
import { Button } from "../ui/button";
import DeleteDialog from "./DeleteDialog";

const MyPropertyCard = ({ property }: any) => {
  const location = property.location?.title?.split(", ");
  return (
    <Card key={property._id} className=" p-4 h-fit gap-x-0">
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="sm:w-1/3 ">
          <Link href={`/properties/${property._id}`}>
            <div className="h-full overflow-hidden">
              <img
                //   src={property.images[0] || "/placeholder.svg"}
                src={property.bannerImage || ""}
                alt={property.title}
                className=" h-full w-[300px] object-cover rounded-md transition-transform "
              />
            </div>
          </Link>
        </div>
        <div className="flex flex-1 flex-col ">
          <div className="flex items-center justify-between">
            <Badge variant={property.featured ? "default" : "outline"}>
              {property.type.charAt(0).toUpperCase() + property.type.slice(1)}
            </Badge>
            <span className="text-lg font-bold text-primary">
              NPR. {property.price}/month
            </span>
          </div>
          <Link href={`/properties/${property._id}`}>
            <CardTitle className="mt-2 text-lg hover:underline">
              {property.title}
            </CardTitle>
          </Link>
          <div className="mt-1 flex items-center text-sm text-muted-foreground">
            <MapPin className="mr-1 h-3 w-3" />
            {location[0]}, {location[location.length - 4]}
          </div>
          <p className="mt-2 line-clamp-2 text-muted-foreground">
            {property.description}
          </p>
          <div className="mt-3 flex items-center gap-4 text-sm">
            <div className="flex items-center">
              <Home className="mr-1 h-3 w-3" />
              {property.numBedrooms}{" "}
              {property.numBedrooms === 1 ? "bed" : "beds"}
            </div>
            <div className="flex items-center">
              <Building className="mr-1 h-3 w-3" />
              {property.numBathrooms}{" "}
              {property.numBathrooms === 1 ? "bath" : "baths"}
            </div>
            <div>{property.area} ft²</div>
          </div>
          <div className="mt-4 flex items-center gap-2">
            {property.amenities.slice(0, 3).map((amenity: string) => (
              <Badge
                key={amenity}
                variant="outline"
                className="text-xs capitalize"
              >
                {amenity}
              </Badge>
            ))}
            {property.amenities.length > 3 && (
              <Badge variant="outline" className="text-xs">
                +{property.amenities.length - 3} more
              </Badge>
            )}
          </div>
          <div className="mt-2.5 flex items-center gap-2">
            <Link href={`/properties/list/${property._id}`}>
              <Button
                className="ml-auto border-2 font-poppins rounded-full text-black/50 font-semibold gap-4 border-[#E4E4E7]"
                variant="outline"
              >
                <span className="hidden sm:block">Edit</span>
                <Pencil />
              </Button>
            </Link>

            <DeleteDialog propertyId={property?._id}/>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default MyPropertyCard;
