"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Bed, Bath, Ruler, MapPin, Phone, Mail, ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react"
import ContactForm from "./contact-form"
import { formatPriceInIndian } from "@/lib/utils"
import { fetchProperties, Property } from "@/lib/supabase"

interface PropertyDetailProps {
  propertyId: string
}

export default function PropertyDetail({ propertyId }: PropertyDetailProps) {
  const [property, setProperty] = useState<Property | null>(null)
  const [allProperties, setAllProperties] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)
  const [showContactForm, setShowContactForm] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  useEffect(() => {
    loadProperty()
  }, [propertyId])

  const loadProperty = async () => {
    try {
      setLoading(true)
      const properties = await fetchProperties()
      setAllProperties(properties)
      const found = properties.find((p) => p.id === propertyId)
      setProperty(found || null)
    } catch (error) {
      console.error("Failed to load property:", error)
      setProperty(null)
    } finally {
      setLoading(false)
    }
  }

  const currentIndex = allProperties.findIndex((p) => p.id === propertyId)
  const previousProperty = currentIndex > 0 ? allProperties[currentIndex - 1] : null
  const nextProperty = currentIndex < allProperties.length - 1 ? allProperties[currentIndex + 1] : null

  if (loading) {
    return (
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">Loading property...</div>
      </section>
    )
  }

  if (!property) {
    return (
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-3xl font-bold mb-4">Property not found</h1>
          <Link href="/properties" className="text-primary hover:underline">
            Back to properties
          </Link>
        </div>
      </section>
    )
  }

  const images = property.image_url ? [property.image_url] : ["/placeholder.jpg"]

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length)
  }

  return (
    <section className="bg-background py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/properties"
          className="flex items-center gap-2 text-primary hover:text-primary/80 mb-8 font-semibold"
        >
          <ArrowLeft size={20} />
          Back to Properties
        </Link>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Image Gallery */}
            <div className="relative mb-8 rounded-lg overflow-hidden h-96 bg-muted group">
              <img
                src={images[currentImageIndex] || "/placeholder.svg"}
                alt={property.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 right-4">
                <span className="bg-accent text-accent-foreground px-4 py-2 rounded-full font-semibold capitalize">
                  {property.property_type}
                </span>
              </div>

              {/* Image Counter */}
              <div className="absolute bottom-4 right-4 bg-black/60 text-white px-3 py-1 rounded-full text-sm">
                {currentImageIndex + 1} / {images.length}
              </div>

              {/* Previous Button */}
              {images.length > 1 && (
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-primary/80 hover:bg-primary text-primary-foreground rounded-full p-2 transition opacity-0 group-hover:opacity-100"
                  aria-label="Previous image"
                >
                  <ChevronLeft size={24} />
                </button>
              )}

              {/* Next Button */}
              {images.length > 1 && (
                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-primary/80 hover:bg-primary text-primary-foreground rounded-full p-2 transition opacity-0 group-hover:opacity-100"
                  aria-label="Next image"
                >
                  <ChevronRight size={24} />
                </button>
              )}

              {/* Image Thumbnails */}
              {images.length > 1 && (
                <div className="absolute bottom-4 left-4 flex gap-2">
                  {images.map((_: string, index: number) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`w-2 h-2 rounded-full transition ${
                        index === currentImageIndex ? "bg-primary" : "bg-white/50 hover:bg-white/75"
                      }`}
                      aria-label={`Go to image ${index + 1}`}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Title and Basic Info */}
            <div className="bg-card rounded-lg p-8 mb-8">
              <h1 className="text-4xl font-bold mb-2">{property.title}</h1>
              <div className="flex items-center gap-2 text-muted-foreground mb-6">
                <MapPin size={20} />
                <span>{property.location}</span>
              </div>

              <div className="grid grid-cols-3 gap-6 mb-8">
                {property.bedrooms !== null && (
                  <div className="flex items-center gap-3">
                    <Bed size={24} className="text-primary" />
                    <div>
                      <p className="text-sm text-muted-foreground">Bedrooms</p>
                      <p className="font-bold text-lg">{property.bedrooms}</p>
                    </div>
                  </div>
                )}
                {property.bathrooms !== null && (
                  <div className="flex items-center gap-3">
                    <Bath size={24} className="text-primary" />
                    <div>
                      <p className="text-sm text-muted-foreground">Bathrooms</p>
                      <p className="font-bold text-lg">{property.bathrooms}</p>
                    </div>
                  </div>
                )}
                <div className="flex items-center gap-3">
                  <Ruler size={24} className="text-primary" />
                  <div>
                    <p className="text-sm text-muted-foreground">Square Feet</p>
                    <p className="font-bold text-lg">{property.area ? property.area.toLocaleString() : "N/A"}</p>
                  </div>
                </div>
              </div>

              <div className="border-t border-border pt-8">
                <p className="text-4xl font-bold text-primary mb-2">₹{formatPriceInIndian(property.price)}</p>
                <p className="text-muted-foreground">Status: <span className="capitalize font-semibold text-foreground">{property.status}</span></p>
              </div>
            </div>

            {/* Description */}
            {property.description && (
              <div className="bg-card rounded-lg p-8 mb-8">
                <h2 className="text-2xl font-bold mb-4">Description</h2>
                <p className="text-foreground text-lg leading-relaxed">{property.description}</p>
              </div>
            )}

            {/* Amenities */}
            {property.amenities && (
              <div className="bg-card rounded-lg p-8">
                <h2 className="text-2xl font-bold mb-6">Amenities</h2>
                <div className="grid grid-cols-2 gap-4">
                  {property.amenities.split(",").map((amenity: string, index: number) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span>{amenity.trim()}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-primary text-primary-foreground rounded-lg p-8">
              <h3 className="text-xl font-bold mb-2">Interested in this property?</h3>
              <p className="text-primary-foreground/80 mb-6">Contact us for more information or to schedule a visit.</p>

              <button
                onClick={() => setShowContactForm(!showContactForm)}
                className="w-full px-6 py-3 bg-accent text-accent-foreground rounded-lg hover:bg-accent/90 transition font-semibold mb-4"
              >
                {showContactForm ? "Hide Form" : "Request Information"}
              </button>

              <div className="space-y-4 pt-6 border-t border-primary-foreground/20">
                <div className="flex items-center gap-3">
                  <Phone size={20} />
                  <div>
                    <p className="text-sm text-primary-foreground/80">Phone</p>
                    <p className="font-semibold">+91 8963950186</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Mail size={20} />
                  <div>
                    <p className="text-sm text-primary-foreground/80">Email</p>
                    <p className="font-semibold text-sm">info@jainsonrealtech.com</p>
                  </div>
                </div>
              </div>
            </div>

            {showContactForm && (
              <div className="mt-6 bg-card rounded-lg p-8">
                <ContactForm propertyId={property.id} propertyTitle={property.title} />
              </div>
            )}
          </div>
        </div>

        {/* Navigation to Next/Previous Properties */}
        <div className="mt-16 pt-8 border-t border-border">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Previous Property */}
            {previousProperty ? (
              <Link
                href={`/properties/${previousProperty.id}`}
                className="group flex items-center gap-4 p-4 bg-card rounded-lg hover:bg-accent/10 transition"
              >
                <ChevronLeft size={24} className="text-primary group-hover:-translate-x-1 transition" />
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground mb-1">← Previous Property</p>
                  <h3 className="font-semibold text-lg group-hover:text-primary transition line-clamp-2">
                    {previousProperty.title}
                  </h3>
                  <p className="text-sm text-primary font-bold">₹{formatPriceInIndian(previousProperty.price)}</p>
                </div>
              </Link>
            ) : (
              <div className="p-4 bg-card rounded-lg opacity-50 cursor-not-allowed">
                <p className="text-sm text-muted-foreground mb-1">← Previous Property</p>
                <p className="text-muted-foreground">No previous property</p>
              </div>
            )}

            {/* Next Property */}
            {nextProperty ? (
              <Link
                href={`/properties/${nextProperty.id}`}
                className="group flex items-center gap-4 p-4 bg-card rounded-lg hover:bg-accent/10 transition justify-end text-right"
              >
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground mb-1">Next Property →</p>
                  <h3 className="font-semibold text-lg group-hover:text-primary transition line-clamp-2">
                    {nextProperty.title}
                  </h3>
                  <p className="text-sm text-primary font-bold">₹{formatPriceInIndian(nextProperty.price)}</p>
                </div>
                <ChevronRight size={24} className="text-primary group-hover:translate-x-1 transition" />
              </Link>
            ) : (
              <div className="p-4 bg-card rounded-lg opacity-50 cursor-not-allowed text-right">
                <p className="text-sm text-muted-foreground mb-1">Next Property →</p>
                <p className="text-muted-foreground">No next property</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
