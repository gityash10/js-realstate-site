"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { supabase } from "@/lib/supabase"
import AdminHeader from "@/components/admin/admin-header"
import PropertyManagement from "@/components/admin/property-management"
import InquiryManagement from "@/components/admin/inquiry-management"

export default function AdminDashboard() {
  const router = useRouter()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [activeTab, setActiveTab] = useState<"properties" | "inquiries">("properties")

  useEffect(() => {
    const checkAuth = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession()

      if (!session) {
        router.push("/admin/login")
      } else {
        setIsAuthenticated(true)
      }
    }

    checkAuth()
  }, [router])

  if (!isAuthenticated) {
    return <div>Loading...</div>
  }

  return (
    <main className="min-h-screen bg-background">
      <AdminHeader activeTab={activeTab} setActiveTab={setActiveTab} />
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === "properties" && <PropertyManagement />}
        {activeTab === "inquiries" && <InquiryManagement />}
      </section>
    </main>
  )
}
