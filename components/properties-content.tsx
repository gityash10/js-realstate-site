"use client"

import type React from "react"

import { useState, useEffect } from "react"
import PropertyCard from "./property-card"
import { Filter, ChevronLeft, ChevronRight } from "lucide-react"
import { fetchProperties, Property } from "@/lib/supabase"

const ITEMS_PER_PAGE = 8

export default function PropertiesContent() {
  const [properties, setProperties] = useState<Property[]>([])
  const [filteredProperties, setFilteredProperties] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)

  // Filter state
  const [filters, setFilters] = useState({
    propertyType: "",
    minPrice: "",
    maxPrice: "",
    minBedrooms: "",
    city: "",
  })

  useEffect(() => {
    loadProperties()
  }, [])

  const loadProperties = async () => {
    try {
      setLoading(true)
      const data = await fetchProperties()
      setProperties(data)
      setFilteredProperties(data)
    } catch (error) {
      console.error("Failed to load properties:", error)
      setProperties([])
      setFilteredProperties([])
    } finally {
      setLoading(false)
    }
  }

  // Get unique cities from properties
  const getUniqueCities = () => {
    const cities = properties
      .map((p) => p.city)
      .filter((city): city is string => Boolean(city))
      .filter((city, index, self) => self.indexOf(city) === index)
      .sort()
    return cities
  }

  const availableCities = getUniqueCities()

  useEffect(() => {
    let filtered = properties

    if (filters.propertyType) {
      filtered = filtered.filter((p) => p.property_type === filters.propertyType)
    }

    if (filters.minPrice) {
      filtered = filtered.filter((p) => p.price >= Number.parseInt(filters.minPrice))
    }

    if (filters.maxPrice) {
      filtered = filtered.filter((p) => p.price <= Number.parseInt(filters.maxPrice))
    }

    if (filters.minBedrooms) {
      filtered = filtered.filter((p) => p.bedrooms && p.bedrooms >= Number.parseInt(filters.minBedrooms))
    }

    if (filters.city) {
      filtered = filtered.filter((p) => p.city && p.city.toLowerCase() === filters.city.toLowerCase())
    }

    setFilteredProperties(filtered)
    setCurrentPage(1) // Reset to first page when filters change
  }, [filters, properties])

  const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>) => {
    const { name, value } = e.target
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const resetFilters = () => {
    setFilters({
      propertyType: "",
      minPrice: "",
      maxPrice: "",
      minBedrooms: "",
      city: "",
    })
  }

  if (loading) {
    return <div className="text-center py-20">Loading properties...</div>
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold mb-12">Available Properties</h1>

      <div className="grid lg:grid-cols-4 gap-8">
        {/* Filters Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-card rounded-lg p-6 sticky top-20">
            <div className="flex items-center gap-2 mb-6">
              <Filter size={20} className="text-primary" />
              <h2 className="font-bold text-lg">Filters</h2>
            </div>

            <div className="space-y-6">
              {/* Property Type */}
              <div>
                <label className="block text-sm font-semibold mb-2">Property Type</label>
                <select
                  name="propertyType"
                  value={filters.propertyType}
                  onChange={handleFilterChange}
                  className="w-full px-3 py-2 border border-border rounded-lg bg-background"
                >
                  <option value="">All Types</option>
                  <option value="apartment">Apartment</option>
                  <option value="house">House</option>
                  <option value="commercial">Commercial</option>
                  <option value="land">Land</option>
                </select>
              </div>

              {/* Price Range */}
              <div>
                <label className="block text-sm font-semibold mb-2">Min Price</label>
                <input
                  type="number"
                  name="minPrice"
                  value={filters.minPrice}
                  onChange={handleFilterChange}
                  placeholder="0"
                  className="w-full px-3 py-2 border border-border rounded-lg bg-background"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Max Price</label>
                <input
                  type="number"
                  name="maxPrice"
                  value={filters.maxPrice}
                  onChange={handleFilterChange}
                  placeholder="5000000"
                  className="w-full px-3 py-2 border border-border rounded-lg bg-background"
                />
              </div>

              {/* Bedrooms */}
              <div>
                <label className="block text-sm font-semibold mb-2">Min Bedrooms</label>
                <select
                  name="minBedrooms"
                  value={filters.minBedrooms}
                  onChange={handleFilterChange}
                  className="w-full px-3 py-2 border border-border rounded-lg bg-background"
                >
                  <option value="">Any</option>
                  <option value="1">1+</option>
                  <option value="2">2+</option>
                  <option value="3">3+</option>
                  <option value="4">4+</option>
                  <option value="5">5+</option>
                </select>
              </div>

              {/* City */}
              <div>
                <label className="block text-sm font-semibold mb-2">City</label>
                <select
                  name="city"
                  value={filters.city}
                  onChange={handleFilterChange}
                  className="w-full px-3 py-2 border border-border rounded-lg bg-background"
                >
                  <option value="">All Cities</option>
                  {availableCities.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
              </div>

              <button
                onClick={resetFilters}
                className="w-full px-4 py-2 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/80 transition font-semibold"
              >
                Reset Filters
              </button>
            </div>
          </div>
        </div>

        {/* Properties Grid */}
        <div className="lg:col-span-3">
          <p className="text-muted-foreground mb-6">Showing {filteredProperties.length} properties</p>

          {filteredProperties.length > 0 ? (
            <>
              <div className="grid md:grid-cols-2 gap-6">
                {filteredProperties
                  .slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE)
                  .map((property) => (
                    <PropertyCard key={property.id} property={property} />
                  ))}
              </div>

              {/* Pagination Controls */}
              {filteredProperties.length > ITEMS_PER_PAGE && (
                <div className="mt-8 flex items-center justify-center gap-4">
                  <button
                    onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                    className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <ChevronLeft size={20} />
                    Previous
                  </button>

                  <div className="flex items-center gap-2">
                    {Array.from({
                      length: Math.ceil(filteredProperties.length / ITEMS_PER_PAGE),
                    }).map((_, index) => (
                      <button
                        key={index + 1}
                        onClick={() => setCurrentPage(index + 1)}
                        className={`px-3 py-2 rounded-lg font-semibold transition ${
                          currentPage === index + 1
                            ? "bg-primary text-primary-foreground"
                            : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                        }`}
                      >
                        {index + 1}
                      </button>
                    ))}
                  </div>

                  <button
                    onClick={() =>
                      setCurrentPage((prev) =>
                        Math.min(prev + 1, Math.ceil(filteredProperties.length / ITEMS_PER_PAGE))
                      )
                    }
                    disabled={currentPage === Math.ceil(filteredProperties.length / ITEMS_PER_PAGE)}
                    className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Next
                    <ChevronRight size={20} />
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-20">
              <p className="text-xl text-muted-foreground">No properties found matching your filters.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
