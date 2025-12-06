"use client"

import { useState, useEffect } from "react"
import { Plus, Edit2, Trash2 } from "lucide-react"
import AddPropertyForm from "./add-property-form"
import { fetchProperties, deleteProperty, Property } from "@/lib/supabase"
import { formatPriceInIndian } from "@/lib/utils"

export default function PropertyManagement() {
  const [properties, setProperties] = useState<Property[]>([])
  const [showForm, setShowForm] = useState(false)
  const [editingProperty, setEditingProperty] = useState<Property | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    loadProperties()
  }, [])

  const loadProperties = async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await fetchProperties()
      setProperties(data)
    } catch (err) {
      setError("Failed to load properties")
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this property?")) {
      try {
        await deleteProperty(id)
        setProperties(properties.filter((p) => p.id !== id))
      } catch (err) {
        setError("Failed to delete property")
        console.error(err)
      }
    }
  }

  const handlePropertyAdded = () => {
    setShowForm(false)
    setEditingProperty(null)
    loadProperties()
  }

  const handleEdit = (property: Property) => {
    setEditingProperty(property)
    setShowForm(true)
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Property Management</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-semibold"
        >
          <Plus size={20} />
          Add Property
        </button>
      </div>

      {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-8">{error}</div>}

      {showForm && (
        <div className="bg-card rounded-lg p-8 mb-8">
          <AddPropertyForm onClose={handlePropertyAdded} editingProperty={editingProperty} />
        </div>
      )}

      <div className="bg-card rounded-lg overflow-hidden">
        {loading ? (
          <div className="p-8 text-center">Loading properties...</div>
        ) : properties.length === 0 ? (
          <div className="p-8 text-center text-muted-foreground">No properties found</div>
        ) : (
          <table className="w-full">
          <thead className="bg-secondary">
            <tr>
              <th className="px-6 py-3 text-left font-semibold">Title</th>
              <th className="px-6 py-3 text-left font-semibold">Location</th>
              <th className="px-6 py-3 text-left font-semibold">Price</th>
              <th className="px-6 py-3 text-left font-semibold">Bedrooms</th>
              <th className="px-6 py-3 text-left font-semibold">Status</th>
              <th className="px-6 py-3 text-left font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {properties.map((property) => (
              <tr key={property.id} className="border-t border-border hover:bg-secondary/50 transition">
                <td className="px-6 py-4">{property.title}</td>
                <td className="px-6 py-4">{property.location}</td>
                <td className="px-6 py-4">₹{formatPriceInIndian(property.price)}</td>
                <td className="px-6 py-4">{property.bedrooms || "-"}</td>
                <td className="px-6 py-4">
                  <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-semibold">
                    {property.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(property)}
                      className="p-2 hover:bg-secondary rounded-lg transition"
                    >
                      <Edit2 size={18} className="text-blue-500" />
                    </button>
                    <button
                      onClick={() => handleDelete(property.id)}
                      className="p-2 hover:bg-secondary rounded-lg transition"
                    >
                      <Trash2 size={18} className="text-destructive" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        )}
      </div>
    </div>
  )
}
