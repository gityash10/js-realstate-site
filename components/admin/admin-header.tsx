"use client"

import Link from "next/link"
import { LogOut, KeyRound } from "lucide-react"
import { useRouter } from "next/navigation"
import { supabase } from "@/lib/supabase"

interface AdminHeaderProps {
  activeTab: "properties" | "inquiries"
  setActiveTab: (tab: "properties" | "inquiries") => void
}

export default function AdminHeader({ activeTab, setActiveTab }: AdminHeaderProps) {
  const router = useRouter()

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push("/admin/login")
  }

  return (
    <header className="sticky top-0 z-50 bg-card border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/admin/dashboard" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">JR</span>
            </div>
            <span className="font-bold text-lg text-primary">Admin Portal</span>
          </Link>

          <nav className="flex gap-8 items-center">
            <button
              onClick={() => setActiveTab("properties")}
              className={`font-semibold transition ${activeTab === "properties"
                  ? "text-primary border-b-2 border-primary pb-2"
                  : "text-foreground hover:text-primary"
                }`}
            >
              Properties
            </button>
            <button
              onClick={() => setActiveTab("inquiries")}
              className={`font-semibold transition ${activeTab === "inquiries"
                  ? "text-primary border-b-2 border-primary pb-2"
                  : "text-foreground hover:text-primary"
                }`}
            >
              Inquiries
            </button>
            <div className="flex items-center gap-4 pl-4 border-l border-border">
              <Link
                href="/admin/change-password"
                className="flex items-center gap-2 px-3 py-2 text-foreground hover:text-primary hover:bg-primary/5 rounded-lg transition"
              >
                <KeyRound size={18} />
                <span className="text-sm font-medium">Change Password</span>
              </Link>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-3 py-2 text-destructive hover:bg-destructive/10 rounded-lg transition"
              >
                <LogOut size={18} />
                <span className="text-sm font-medium">Logout</span>
              </button>
            </div>
          </nav>
        </div>
      </div>
    </header>
  )
}
