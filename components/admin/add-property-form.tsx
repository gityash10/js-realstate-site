"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Upload, X } from "lucide-react"
import { addProperty, updateProperty, Property } from "@/lib/supabase"

interface AddPropertyFormProps {
  onClose: () => void
  editingProperty?: Property | null
}

export default function AddPropertyForm({ onClose, editingProperty }: AddPropertyFormProps) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    location: "",
    city: "",
    state: "",
    zip_code: "",
    price: "",
    propertyType: "apartment",
    bedrooms: "",
    bathrooms: "",
    areaSqft: "",
    amenities: "",
    featured: false,
  })
  const [uploadedImages, setUploadedImages] = useState<File[]>([])
  const [imagePreviews, setImagePreviews] = useState<string[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  // Populate form when editing
  useEffect(() => {
    if (editingProperty) {
      setFormData({
        title: editingProperty.title,
        description: editingProperty.description || "",
        location: editingProperty.location,
        city: editingProperty.city,
        state: editingProperty.state,
        zip_code: editingProperty.zip_code || "",
        price: editingProperty.price.toString(),
        propertyType: editingProperty.property_type,
        bedrooms: editingProperty.bedrooms?.toString() || "",
        bathrooms: editingProperty.bathrooms?.toString() || "",
        areaSqft: editingProperty.area?.toString() || "",
        amenities: editingProperty.amenities || "",
        featured: editingProperty.featured || false,
      })
      if (editingProperty.image_url) {
        setImagePreviews([editingProperty.image_url])
      }
    }
  }, [editingProperty])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }))
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    
    if (uploadedImages.length + files.length > 5) {
      setError("Maximum 5 images allowed per property")
      return
    }

    // Create previews
    files.forEach((file) => {
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreviews((prev) => [...prev, reader.result as string])
      }
      reader.readAsDataURL(file)
    })

    setUploadedImages((prev) => [...prev, ...files])
  }

  const removeImage = (index: number) => {
    setUploadedImages((prev) => prev.filter((_, i) => i !== index))
    setImagePreviews((prev) => prev.filter((_, i) => i !== index))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    
    try {
      setIsLoading(true)
      
      // Convert price to number
      const price = parseFloat(formData.price)
      if (isNaN(price)) {
        setError("Price must be a valid number")
        return
      }

      if (!formData.title.trim()) {
        setError("Property title is required")
        return
      }

      // Convert bedrooms and bathrooms to numbers if provided
      const bedrooms = formData.bedrooms ? parseInt(formData.bedrooms) : undefined
      const bathrooms = formData.bathrooms ? parseInt(formData.bathrooms) : undefined
      const area = formData.areaSqft ? parseInt(formData.areaSqft) : undefined

      // Use first uploaded image or placeholder
      const primaryImage = imagePreviews.length > 0 ? imagePreviews[0] : "/placeholder.jpg"

      const propertyData = {
        title: formData.title,
        location: formData.location,
        city: formData.city,
        state: formData.state,
        zip_code: formData.zip_code || undefined,
        property_type: formData.propertyType,
        price: price,
        bedrooms: bedrooms || 0,
        bathrooms: bathrooms,
        area: area,
        description: formData.description,
        amenities: formData.amenities || undefined,
        image_url: primaryImage,
        featured: formData.featured,
        status: "available" as const,
      }

      // Add or update property
      if (editingProperty) {
        // Update existing property
        await updateProperty(editingProperty.id, propertyData)
      } else {
        // Add new property
        await addProperty(propertyData)
      }

      // Reset form and close
      setFormData({
        title: "",
        description: "",
        location: "",
        city: "",
        state: "",
        zip_code: "",
        price: "",
        propertyType: "apartment",
        bedrooms: "",
        bathrooms: "",
        areaSqft: "",
        amenities: "",
        featured: false,
      })
      setUploadedImages([])
      setImagePreviews([])
      setError(null)
      setSuccess(true)
      
      // Close form after 1 second to show success message
      setTimeout(() => {
        onClose()
      }, 1000)
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Failed to add property. Please try again."
      setError(errorMessage)
      console.error("Form submission error:", err)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h2 className="text-2xl font-bold">{editingProperty ? "Edit Property" : "Add New Property"}</h2>

      {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">{error}</div>}

      {success && <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">Property added successfully!</div>}

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold mb-2">Title</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-border rounded-lg bg-background"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2">Price</label>
          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-border rounded-lg bg-background"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2">Location</label>
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-border rounded-lg bg-background"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2">City</label>
          <input
            type="text"
            name="city"
            value={formData.city}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-border rounded-lg bg-background"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2">State</label>
          <input
            type="text"
            name="state"
            value={formData.state}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-border rounded-lg bg-background"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2">Zip Code</label>
          <input
            type="text"
            name="zip_code"
            value={formData.zip_code}
            onChange={handleChange}
            maxLength={20}
            className="w-full px-4 py-2 border border-border rounded-lg bg-background"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2">Property Type</label>
          <select
            name="propertyType"
            value={formData.propertyType}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-border rounded-lg bg-background"
          >
            <option value="apartment">Apartment</option>
            <option value="house">House</option>
            <option value="commercial">Commercial</option>
            <option value="land">Land</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2">Bedrooms</label>
          <input
            type="number"
            name="bedrooms"
            value={formData.bedrooms}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-border rounded-lg bg-background"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2">Bathrooms</label>
          <input
            type="number"
            name="bathrooms"
            value={formData.bathrooms}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-border rounded-lg bg-background"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2">Area (sqft)</label>
          <input
            type="number"
            name="areaSqft"
            value={formData.areaSqft}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-border rounded-lg bg-background"
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          id="featured"
          name="featured"
          checked={formData.featured}
          onChange={handleChange}
          className="w-4 h-4 rounded border-border"
        />
        <label htmlFor="featured" className="text-sm font-semibold cursor-pointer">
          Featured Property
        </label>
      </div>

      <div>
        <label className="block text-sm font-semibold mb-2">Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows={4}
          className="w-full px-4 py-2 border border-border rounded-lg bg-background"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold mb-2">Amenities (comma separated)</label>
        <textarea
          name="amenities"
          value={formData.amenities}
          onChange={handleChange}
          placeholder="e.g., Swimming Pool, Gym, Parking"
          rows={2}
          className="w-full px-4 py-2 border border-border rounded-lg bg-background"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold mb-2">Property Images</label>
        <p className="text-xs text-muted-foreground mb-2">Upload up to 5 images (PNG, JPG, GIF)</p>
      
        {/* Upload Area */}
        <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:bg-secondary/50 transition cursor-pointer">
          <input
            type="file"
            multiple
            accept="image/png,image/jpeg,image/gif"
            onChange={handleImageUpload}
            className="hidden"
            id="image-upload"
            disabled={isLoading}
          />
          <label htmlFor="image-upload" className="cursor-pointer">
            <Upload className="w-8 h-8 text-primary mx-auto mb-2" />
            <p className="font-semibold">Click to upload images</p>
            <p className="text-sm text-muted-foreground">or drag and drop</p>
          </label>
        </div>

        {/* Image Previews */}
        {imagePreviews.length > 0 && (
          <div className="mt-4 grid grid-cols-2 md:grid-cols-3 gap-4">
            {imagePreviews.map((preview, index) => (
              <div key={index} className="relative group">
                <img
                  src={preview}
                  alt={`Preview ${index + 1}`}
                  className="w-full h-32 object-cover rounded-lg"
                />
                <button
                  type="button"
                  onClick={() => removeImage(index)}
                  className="absolute top-1 right-1 bg-destructive text-destructive-foreground rounded-full p-1 opacity-0 group-hover:opacity-100 transition"
                  aria-label="Remove image"
                >
                  <X size={16} />
                </button>
                <p className="text-xs text-muted-foreground mt-1">Image {index + 1}</p>
              </div>
            ))}
          </div>
        )}
      
        {uploadedImages.length > 0 && (
          <p className="text-sm text-primary mt-2">
            {uploadedImages.length} image(s) selected (Max: 5)
          </p>
        )}
      </div>

      <div className="flex gap-4">
        <button
          type="submit"
          disabled={isLoading}
          className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-semibold disabled:opacity-50"
        >
          {isLoading ? (editingProperty ? "Updating..." : "Adding...") : (editingProperty ? "Update Property" : "Add Property")}
        </button>
        <button
          type="button"
          onClick={onClose}
          disabled={isLoading}
          className="px-6 py-2 border border-border text-foreground rounded-lg hover:bg-secondary transition font-semibold disabled:opacity-50"
        >
          Cancel
        </button>
      </div>
    </form>
  )
}
