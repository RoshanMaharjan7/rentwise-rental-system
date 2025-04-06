"use client"
import { MapPin, Star, User } from "lucide-react"
import React from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

// PropertyTabs component is used to display the property tabs on the detail page
const PropertyTabs = ({ property }: { property: any }) => {

  const mapSrc = `https://maps.google.com/maps?q=${property?.location?.lat},${property?.location?.lng}&hl=en&z=14&output=embed`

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
        {/* <TabsTrigger
          value="reviews"
          className="data-[state=active]:bg-theme hover:cursor-pointer data-[state=active]:text-primary-foreground"
        >
          Reviews
        </TabsTrigger> */}
      </TabsList>
      <TabsContent value="description" className="mt-4 space-y-4">
        <p className="whitespace-pre-line text-sm leading-relaxed">{formatDescription(property?.description)}</p>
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
        // tabIndex="0"
      ></iframe>
        </div>
        {/* <div className="space-y-2">
          <h3 className="font-semibold">Nearby Places</h3>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {property.nearbyPlaces.map((place: any, index: number) => (
              <div key={index} className="rounded-md border p-2 text-sm">
                <div className="font-medium">{place.name}</div>
                <div className="text-xs text-muted-foreground">{place.distance}</div>
              </div>
            ))}
          </div>
        </div> */}
      </TabsContent>
      <TabsContent value="reviews" className="mt-4 space-y-4">
        <div className="flex items-center gap-2">
          <div className="flex">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star key={star} className={`h-5 w-5 ${star <= 4.7 ? "fill-primary text-primary" : "text-muted"}`} />
            ))}
          </div>
          <span className="font-medium">4.7 out of 5</span>
          <span className="text-sm text-muted-foreground">({property?.reviews?.length} reviews)</span>
        </div>
        <div className="space-y-4">
          {property?.reviews?.map((review: any) => (
            <div key={review.id} className="rounded-lg border p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <User className="h-5 w-5 text-muted-foreground" />
                  <span className="font-medium">{review.user}</span>
                </div>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`h-4 w-4 ${star <= review.rating ? "fill-primary text-primary" : "text-muted"}`}
                    />
                  ))}
                </div>
              </div>
              <div className="mt-1 text-xs text-muted-foreground">{new Date(review.date).toLocaleDateString()}</div>
              <p className="mt-2 text-sm">{review.comment}</p>
            </div>
          ))}
        </div>
      </TabsContent>
    </Tabs>
  )
}

export default PropertyTabs;


const formatDescription = (description: string) => {
    if (!description) return null;

    // Split the description at each newline and map each part to a string with <br />
    return description.split('\n').map((line, index) => (
      <React.Fragment key={index}>
        {line}
        <br />
      </React.Fragment>
    ));
  };        