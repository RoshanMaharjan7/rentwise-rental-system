"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

import { Button } from "@/components/ui/button"

// ImageGallery component is used to display the image gallery on the detail page
export function ImageGallery({ images, title }: { images: string[], title: string }) {

  // State to store the active image index
  const [activeImageIndex, setActiveImageIndex] = useState(0)

  // Navigate to previous image
  const prevImage = () => {
    setActiveImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))
  }

  // Navigate to next image
  const nextImage = () => {
    setActiveImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))
  }

  return (
    <div className="">
      <div className="relative aspect-video overflow-hidden rounded-lg">
        <img
          src={images[activeImageIndex] || "/placeholder.svg"}
          alt={`${title} - Image ${activeImageIndex + 1}`}
          className="h-full w-full object-cover"
        />
        <Button
          variant="outline"
          size="icon"
          className="absolute left-2 top-1/2 -translate-y-1/2 bg-theme/90 text-primary-foreground hover:bg-theme"
          onClick={prevImage}
          title="Previous image"
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <Button
          variant="outline"
          size="icon"
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-theme/90 text-primary-foreground hover:bg-theme"
          onClick={nextImage}
          title="Next image"
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
        <div className="absolute bottom-2 right-2 rounded bg-background/80 px-2 py-1 text-xs">
          {activeImageIndex + 1} / {images.length}
        </div>
      </div>
      <div className="flex gap-2 overflow-x-auto  py-4 pl-1">
        {images.map((image:string, index:number) => (
          <button
            key={index}
            className={`relative min-w-[100px] hover:cursor-pointer overflow-hidden rounded-md ${
              index === activeImageIndex ? "ring-2 ring-theme" : ""
            }`}
            onClick={() => setActiveImageIndex(index)}
          >
            <div className="aspect-video w-[100px]">
              <img
                src={image || "/placeholder.svg"}
                alt={`${title} - Thumbnail ${index + 1}`}
                className="h-full w-full object-cover"
              />
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}

