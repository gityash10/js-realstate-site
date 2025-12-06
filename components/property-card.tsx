"use client"

import Link from "next/link"
import { useState } from "react"
import { Bed, Bath, Ruler, ChevronLeft, ChevronRight } from "lucide-react"
import { formatPriceInIndian } from "@/lib/utils"

interface PropertyCardProps {
  property: {
    id: string
    title: string
    location: string
    price: number
    bedrooms?: number | null
    bathrooms?: number | null
    area?: number | null
    image_url?: string
    images?: string[]
    property_type: string
  }
}

export default function PropertyCard({ property }: PropertyCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const images = property.images || [property.image_url]

  const handlePrevImage = (e: React.MouseEvent) => {
    e.preventDefault()
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length)
  }

  const handleNextImage = (e: React.MouseEvent) => {
    e.preventDefault()
    setCurrentImageIndex((prev) => (prev + 1) % images.length)
  }

  return (
    <Link href={`/properties/${property.id}`}>
      <div className="bg-card rounded-lg overflow-hidden hover:shadow-lg transition transform hover:-translate-y-1">
        <div className="relative overflow-hidden h-48 group">
          <img
            src={images[currentImageIndex] || "/placeholder.svg"}
            alt={property.title}
            className="w-full h-full object-cover hover:scale-105 transition duration-300"
          />
          <div className="absolute top-4 right-4">
            <span className="bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-semibold capitalize">
              {property.property_type}
            </span>
          </div>

          {/* Image Navigation Buttons */}
          {images.length > 1 && (
            <>
              <button
                onClick={handlePrevImage}
                className="absolute left-2 top-1/2 -translate-y-1/2 bg-primary/80 hover:bg-primary text-primary-foreground rounded-full p-1 transition opacity-0 group-hover:opacity-100"
                aria-label="Previous image"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                onClick={handleNextImage}
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-primary/80 hover:bg-primary text-primary-foreground rounded-full p-1 transition opacity-0 group-hover:opacity-100"
                aria-label="Next image"
              >
                <ChevronRight size={16} />
              </button>

              {/* Image Counter */}
              <div className="absolute bottom-2 right-2 bg-black/60 text-white px-2 py-1 rounded text-xs opacity-0 group-hover:opacity-100 transition">
                {currentImageIndex + 1}/{images.length}
              </div>
            </>
          )}
        </div>
        <div className="p-6">
          <h3 className="font-bold text-lg mb-2 line-clamp-2">{property.title}</h3>
          <p className="text-muted-foreground text-sm mb-4">{property.location}</p>

          <div className="flex gap-4 mb-4 text-sm">
            {property.bedrooms !== null && (
              <div className="flex items-center gap-1">
                <Bed size={18} className="text-primary" />
                <span>{property.bedrooms} Bed</span>
              </div>
            )}
            {property.bathrooms !== null && (
              <div className="flex items-center gap-1">
                <Bath size={18} className="text-primary" />
                <span>{property.bathrooms} Bath</span>
              </div>
            )}
            {property.area && (
              <div className="flex items-center gap-1">
                <Ruler size={18} className="text-primary" />
                <span>{property.area.toLocaleString()} sqft</span>
              </div>
            )}
          </div>

          <div className="border-t border-border pt-4">
            <p className="text-2xl font-bold text-primary">₹{formatPriceInIndian(property.price)}</p>
          </div>
        </div>
      </div>
    </Link>
  )
}
