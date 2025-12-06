"use client"

import { useState, useEffect } from "react"
import PropertyCard from "./property-card"
import { fetchProperties, Property } from "@/lib/supabase"

export default function FeaturedProperties() {
  const [properties, setProperties] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadFeaturedProperties()
  }, [])

  const loadFeaturedProperties = async () => {
    try {
      setLoading(true)
      const allProperties = await fetchProperties()
      // Get featured properties (where featured = true) or limit to first 3
      const featured = allProperties.filter((p) => p.featured).slice(0, 3)
      // If less than 3 featured, fill with recent properties
      if (featured.length < 3) {
        const recent = allProperties.filter((p) => !p.featured).slice(0, 3 - featured.length)
        setProperties([...featured, ...recent])
      } else {
        setProperties(featured)
      }
    } catch (error) {
      console.error("Failed to load featured properties:", error)
      setProperties([])
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="py-20 md:py-28 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Featured Properties</h2>
          <p className="text-lg text-muted-foreground">Handpicked properties from our premium collection</p>
        </div>
        {loading ? (
          <div className="text-center py-12">Loading featured properties...</div>
        ) : properties.length > 0 ? (
          <div className="grid md:grid-cols-3 gap-6">
            {properties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 text-muted-foreground">No properties available</div>
        )}
      </div>
    </section>
  )
}
