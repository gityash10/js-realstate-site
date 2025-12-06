"use client"

import { useState, useEffect } from "react"
import { CheckCircle, Trash2 } from "lucide-react"
import { fetchInquiries, updateInquiryStatus, deleteInquiry, Inquiry } from "@/lib/supabase"

export default function InquiryManagement() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    loadInquiries()
  }, [])

  const loadInquiries = async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await fetchInquiries()
      setInquiries(data)
    } catch (err) {
      setError("Failed to load inquiries")
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleMarkAsContacted = async (id: string) => {
    try {
      await updateInquiryStatus(id, "contacted")
      setInquiries(inquiries.map((inq) => (inq.id === id ? { ...inq, status: "contacted" } : inq)))
    } catch (err) {
      setError("Failed to update inquiry status")
      console.error(err)
    }
  }

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this inquiry?")) {
      try {
        await deleteInquiry(id)
        setInquiries(inquiries.filter((inq) => inq.id !== id))
      } catch (err) {
        setError("Failed to delete inquiry")
        console.error(err)
      }
    }
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Inquiries Management</h1>
      </div>

      {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-8">{error}</div>}

      <div className="bg-card rounded-lg overflow-hidden border border-border">
        {loading ? (
          <div className="p-8 text-center">Loading inquiries...</div>
        ) : inquiries.length === 0 ? (
          <div className="p-8 text-center text-muted-foreground">No inquiries found</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-secondary/50">
                <tr>
                  <th className="px-6 py-3 text-left font-semibold text-sm">Name</th>
                  <th className="px-6 py-3 text-left font-semibold text-sm">Email</th>
                  <th className="px-6 py-3 text-left font-semibold text-sm">Phone</th>
                  <th className="px-6 py-3 text-left font-semibold text-sm">Subject/Type</th>
                  <th className="px-6 py-3 text-left font-semibold text-sm">Message</th>
                  <th className="px-6 py-3 text-left font-semibold text-sm">Status</th>
                  <th className="px-6 py-3 text-left font-semibold text-sm">Date</th>
                  <th className="px-6 py-3 text-left font-semibold text-sm">Actions</th>
                </tr>
              </thead>
              <tbody>
                {inquiries.map((inquiry) => (
                  <tr key={inquiry.id} className="border-t border-border hover:bg-secondary/20 transition">
                    <td className="px-6 py-4 text-sm font-medium">{inquiry.name}</td>
                    <td className="px-6 py-4 text-sm">{inquiry.email}</td>
                    <td className="px-6 py-4 text-sm">{inquiry.phone || "-"}</td>
                    <td className="px-6 py-4 text-sm">
                      <span className="bg-blue-50 text-blue-700 px-2 py-1 rounded text-xs border border-blue-200">
                        {inquiry.inquiry_type || "General"}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm max-w-xs truncate" title={inquiry.message}>
                      {inquiry.message?.length > 30 ? inquiry.message.substring(0, 30) + "..." : inquiry.message}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          inquiry.status === "new"
                            ? "bg-yellow-100 text-yellow-800 border border-yellow-200"
                            : inquiry.status === "contacted"
                            ? "bg-blue-100 text-blue-800 border border-blue-200"
                            : "bg-green-100 text-green-800 border border-green-200"
                        }`}
                      >
                        {inquiry.status.toUpperCase()}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {new Date(inquiry.created_at).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        {inquiry.status === "new" && (
                          <button
                            onClick={() => handleMarkAsContacted(inquiry.id)}
                            className="p-2 hover:bg-green-50 rounded-lg transition border border-transparent hover:border-green-200"
                            title="Mark as contacted"
                          >
                            <CheckCircle size={18} className="text-green-600" />
                          </button>
                        )}
                        <button
                          onClick={() => handleDelete(inquiry.id)}
                          className="p-2 hover:bg-red-50 rounded-lg transition border border-transparent hover:border-red-200"
                          title="Delete inquiry"
                        >
                          <Trash2 size={18} className="text-red-600" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}