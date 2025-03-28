import Link from "next/link"
import { Building, Home, MapPin } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

const amenitiesOptions = [
  { id: "gym", label: "Gym" },
  { id: "pool", label: "Pool" },
  { id: "parking", label: "Parking" },
  { id: "balcony", label: "Balcony" },
  { id: "garden", label: "Garden" },
  { id: "security", label: "Security" },
]

// PropertyCard component
export function PropertyCard({ property, viewMode = "grid" }: { property: any, viewMode: "grid" | "list" }) {
  // Render grid view
  if (viewMode === "grid") {
    return (
      <Card key={property.id} className="overflow-hidden p-0 gap-y-0 ">
        <CardHeader className="p-0 ">
          <Link href={`/properties/${property.id}`}>
            <div className="aspect-video overflow-hidden">
              <img
                src={"https://images.ctfassets.net/pg6xj64qk0kh/2r4QaBLvhQFH1mPGljSdR9/39b737d93854060282f6b4a9b9893202/camden-paces-apartments-buckhead-ga-terraces-living-room-with-den_1.jpg"}
                alt={property.title}
                className="h-full w-full object-cover transition-transform hover:scale-105"
              />
            </div>
          </Link>
        </CardHeader>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <Badge
              variant={property.featured ? "default" : "outline"}
              className={property.featured ? "bg-primary text-primary-foreground" : ""}
            >
              {property.type.charAt(0).toUpperCase() + property.type.slice(1)}
            </Badge>
            <span className="text-lg font-bold text-primary">${property.price}/mo</span>
          </div>
          <Link href={`/properties/${property.id}`}>
            <CardTitle className="mt-2 text-lg hover:underline">{property.title}</CardTitle>
          </Link>
          <div className="mt-1 flex items-center text-sm text-muted-foreground">
            <MapPin className="mr-1 h-3 w-3" />
            {property.address}
          </div>
          <div className="mt-3 flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <div className="flex items-center">
                <Home className="mr-1 h-3 w-3" />
                {property.bedrooms} {property.bedrooms === 1 ? "bed" : "beds"}
              </div>
              <div className="flex items-center">
                <Building className="mr-1 h-3 w-3" />
                {property.bathrooms} {property.bathrooms === 1 ? "bath" : "baths"}
              </div>
              <div>{property.area} ft²</div>
            </div>
          </div>
        </CardContent>
        <CardFooter className="p-4 pt-0">
          <Button asChild className="w-full">
            <Link href={`/properties/${property.id}`}>View Details</Link>
          </Button>
        </CardFooter>
      </Card>
    )
  } else {
    // Render list view
    return (
      <Card key={property.id} className="overflow-hidden p-0 gap-x-0">
        <div className="flex flex-col sm:flex-row">
          <div className="sm:w-1/3">
            <Link href={`/properties/${property.id}`}>
              <div className="aspect-video sm:aspect-square overflow-hidden">
                <img
                //   src={property.images[0] || "/placeholder.svg"}
                  src={"https://images.ctfassets.net/pg6xj64qk0kh/2r4QaBLvhQFH1mPGljSdR9/39b737d93854060282f6b4a9b9893202/camden-paces-apartments-buckhead-ga-terraces-living-room-with-den_1.jpg"}
                  alt={property.title}
                  className="h-full w-full object-cover transition-transform hover:scale-105"
                />
              </div>
            </Link>
          </div>
          <div className="flex flex-1 flex-col p-4">
            <div className="flex items-center justify-between">
              <Badge variant={property.featured ? "default" : "outline"}>
                {property.type.charAt(0).toUpperCase() + property.type.slice(1)}
              </Badge>
              <span className="text-lg font-bold text-primary">${property.price}/mo</span>
            </div>
            <Link href={`/properties/${property.id}`}>
              <CardTitle className="mt-2 text-lg hover:underline">{property.title}</CardTitle>
            </Link>
            <div className="mt-1 flex items-center text-sm text-muted-foreground">
              <MapPin className="mr-1 h-3 w-3" />
              {property.address}
            </div>
            <p className="mt-2 line-clamp-2 text-muted-foreground">{property.description}</p>
            <div className="mt-3 flex items-center gap-4 text-sm">
              <div className="flex items-center">
                <Home className="mr-1 h-3 w-3" />
                {property.bedrooms} {property.bedrooms === 1 ? "bed" : "beds"}
              </div>
              <div className="flex items-center">
                <Building className="mr-1 h-3 w-3" />
                {property.bathrooms} {property.bathrooms === 1 ? "bath" : "baths"}
              </div>
              <div>{property.area} ft²</div>
            </div>
            <div className="mt-4 flex items-center gap-2">
              {property.amenities.slice(0, 3).map((amenity: string) => (
                <Badge key={amenity} variant="outline" className="text-xs">
                  {amenitiesOptions.find((a) => a.id === amenity)?.label}
                </Badge>
              ))}
              {property.amenities.length > 3 && (
                <Badge variant="outline" className="text-xs">
                  +{property.amenities.length - 3} more
                </Badge>
              )}
            </div>
            <div className="mt-auto pt-4">
              <Button asChild>
                <Link href={`/properties/${property.id}`}>View Details</Link>
              </Button>
            </div>
          </div>
        </div>
      </Card>
    )
  }
}

