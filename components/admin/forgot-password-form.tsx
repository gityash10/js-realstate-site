"use client"

import { useState } from "react"
import { AlertCircle, CheckCircle2 } from "lucide-react"
import { supabase } from "@/lib/supabase"
import Link from "next/link"

export default function ForgotPasswordForm() {
    const [email, setEmail] = useState("")
    const [error, setError] = useState("")
    const [success, setSuccess] = useState(false)
    const [isLoading, setIsLoading] = useState(false)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError("")
        setIsLoading(true)

        try {
            const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, {
                redirectTo: `${window.location.origin}/admin/change-password`,
            })

            if (resetError) {
                throw resetError
            }

            setSuccess(true)
        } catch (err) {
            if (err instanceof Error) {
                setError(err.message)
            } else {
                setError("An error occurred. Please try again.")
            }
        } finally {
            setIsLoading(false)
        }
    }

    if (success) {
        return (
            <div className="text-center space-y-4">
                <div className="flex justify-center text-green-500 mb-4">
                    <CheckCircle2 size={48} />
                </div>
                <h3 className="text-xl font-bold">Check your email</h3>
                <p className="text-muted-foreground">
                    We've sent a password reset link to <strong>{email}</strong>.
                </p>
                <div className="pt-4">
                    <Link href="/admin/login" className="text-primary hover:underline font-semibold">
                        Back to Login
                    </Link>
                </div>
            </div>
        )
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
                <div className="flex items-center gap-2 p-3 bg-destructive/10 border border-destructive text-destructive rounded-lg">
                    <AlertCircle size={20} />
                    <span>{error}</span>
                </div>
            )}

            <div>
                <label className="block text-sm font-semibold mb-2">Email Address</label>
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="admin@example.com"
                    className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                />
            </div>

            <button
                type="submit"
                disabled={isLoading}
                className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-semibold disabled:opacity-50"
            >
                {isLoading ? "Sending Link..." : "Send Reset Link"}
            </button>

            <div className="text-center pt-2">
                <Link href="/admin/login" className="text-sm text-muted-foreground hover:text-primary transition">
                    Back to Login
                </Link>
            </div>
        </form>
    )
}
