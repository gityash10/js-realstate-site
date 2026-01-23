"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { supabase } from "@/lib/supabase"
import AdminHeader from "@/components/admin/admin-header"
import ChangePasswordForm from "@/components/admin/change-password-form"

export default function ChangePasswordPage() {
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

    // Handle tab switching by redirecting back to dashboard with state if needed,
    // or just visual for now. Since this is a separate page, clicking tabs should probably
    // take user back to dashboard.
    const handleTabChange = (tab: "properties" | "inquiries") => {
        // In a real app we might pass this state via query param or proper route
        router.push(`/admin/dashboard?tab=${tab}`)
    }

    if (!isAuthenticated) {
        return <div>Loading...</div>
    }

    return (
        <main className="min-h-screen bg-background">
            <AdminHeader activeTab={activeTab} setActiveTab={handleTabChange} />
            <section className="max-w-md mx-auto px-4 py-12">
                <div className="bg-card rounded-lg p-8 shadow-lg">
                    <h1 className="text-2xl font-bold mb-6">Change Password</h1>
                    <ChangePasswordForm />
                </div>
            </section>
        </main>
    )
}
