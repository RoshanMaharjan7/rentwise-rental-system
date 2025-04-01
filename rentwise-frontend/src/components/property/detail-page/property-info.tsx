"use client"

import { Badge } from "@/components/ui/badge"
import { Building, Calendar, DollarSign, Heart, Home, Info, MapPin, Share } from "lucide-react"
import { Button } from "@/components/ui/button"

// PropertyInfo component is used to display the property information on the detail page
const PropertyInfo = ({ property }: { property: any }) => {
  
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <Badge variant="outline" className="text-sm">
          {property.type.charAt(0).toUpperCase() + property.type.slice(1)}
        </Badge>

        <div className="flex items-center gap-2">
            {/* <Button variant="outline" size="icon" onClick={toggleFavorite}>
                <Heart className={`h-4 w-4 ${isFavorite ? "fill-accent text-accent" : ""}`} />
                <span className="sr-only">{isFavorite ? "Remove from favorites" : "Add to favorites"}</span>
            </Button> */}
          <Button variant="outline" size="icon">
            <Share className="h-4 w-4" />
            <span className="sr-only">Share property</span>
          </Button>
        </div>
      </div>
      <h1 className="text-3xl font-bold">{property.title}</h1>
      <div className="flex items-center text-muted-foreground">
        <MapPin className="mr-1 h-4 w-4" />
        {property.location?.title}
      </div>
      <div className="flex flex-wrap items-center gap-4 text-sm">
        <div className="flex items-center">
          <Home className="mr-1 h-4 w-4" />
          {property.numBedrooms} {property.numBedrooms === 1 ? "Bedroom" : "Bedrooms"}
        </div>
        <div className="flex items-center">
          <Building className="mr-1 h-4 w-4" />
          {property.numBathrooms} {property.numBathrooms === 1 ? "Bathroom" : "Bathrooms"}
        </div>
        <div className="flex items-center">
          <DollarSign className="mr-1 h-4 w-4" />${property.price}/month
        </div>
        <div className="flex items-center">
          <Info className="mr-1 h-4 w-4" />
          {property.area} sq ft
        </div>
        <div className="flex items-center">
          <Calendar className="mr-1 h-4 w-4" />
          {property.availability ? "Available Now" : "Not Available"}
        </div>
      </div>
    </div>
  )
}

export default PropertyInfo;
