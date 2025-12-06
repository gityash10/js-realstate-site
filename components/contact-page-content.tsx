"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Phone, Mail, MapPin, MessageCircle, CheckCircle, AlertCircle } from "lucide-react"
import { addInquiry } from "@/lib/supabase"

export default function ContactPageContent() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  })
  const [mounted, setMounted] = useState(false)

  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  // Ensure component is mounted to prevent hydration mismatches
  useEffect(() => {
    setMounted(true)
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    try {
      const inquiryData = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        message: formData.message,
        property_id: null,
        inquiry_type: formData.subject || "general",
        status: "new" as const,
      }
      
      await addInquiry(inquiryData)
      setSubmitted(true)
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" })

      setTimeout(() => setSubmitted(false), 3000)
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Failed to send message. Please try again."
      setError(errorMessage)
      console.error("Contact form submission error:", err)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Get in Touch</h1>
          <p className="text-xl text-muted-foreground text-balance">
            Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-8 mb-16">
          {/* Contact Info Cards */}
          <div className="bg-card rounded-lg p-8 text-center">
            <Phone className="w-12 h-12 text-primary mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">Phone</h3>
            <p className="text-muted-foreground">+91 8963950186</p>
            <p className="text-sm text-muted-foreground">Mon-Sun, 9am-8pm IST</p>
          </div>

          <div className="bg-card rounded-lg p-8 text-center">
            <Mail className="w-12 h-12 text-primary mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">Email</h3>
            <p className="text-muted-foreground">info@jainsonrealtech.com</p>
            <p className="text-sm text-muted-foreground">We'll reply within 24 hours</p>
          </div>

          <div className="bg-card rounded-lg p-8 text-center">
            <MessageCircle className="w-12 h-12 text-primary mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">WhatsApp</h3>
            <p className="text-muted-foreground">+91 8963950186</p>
            <p className="text-sm text-muted-foreground">Quick responses</p>
          </div>

          <div className="bg-card rounded-lg p-8 text-center">
            <MapPin className="w-12 h-12 text-primary mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">Address</h3>
            <p className="text-muted-foreground">Sector 168</p>
            <p className="text-sm text-muted-foreground">Noida, UttarPradesh, 201305 </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Contact Form */}
          <div className="bg-card rounded-lg p-8">
            <h2 className="text-2xl font-bold mb-6">Send us a Message</h2>

            {submitted && (
              <div className="flex items-center gap-2 p-4 bg-green-100 border border-green-300 text-green-800 rounded-lg mb-6">
                <CheckCircle size={20} />
                <span>Thank you for your message! We'll get back to you soon.</span>
              </div>
            )}

            {error && (
              <div className="flex items-center gap-2 p-4 bg-destructive/10 border border-destructive text-destructive rounded-lg mb-6">
                <AlertCircle size={20} />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2">Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Your name"
                  suppressHydrationWarning
                  className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="your@email.com"
                  suppressHydrationWarning
                  className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Phone</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="(555) 123-4567"
                  suppressHydrationWarning
                  className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Subject</label>
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  suppressHydrationWarning
                  className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">Select a subject</option>
                  <option value="general">General Inquiry</option>
                  <option value="property">Property Question</option>
                  <option value="partnership">Partnership Opportunity</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Tell us how we can help..."
                  rows={5}
                  suppressHydrationWarning
                  className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full px-4 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-semibold disabled:opacity-50"
              >
                {isLoading ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>

          {/* Info Section */}
          <div>
            <h2 className="text-2xl font-bold mb-6">Why Choose Jainson Realtech?</h2>
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="w-1 bg-primary rounded-full"></div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Expert Team</h3>
                  <p className="text-muted-foreground">
                    Our experienced agents have deep knowledge of the local real estate market.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-1 bg-primary rounded-full"></div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Wide Selection</h3>
                  <p className="text-muted-foreground">
                    Browse from hundreds of premium residential and commercial properties.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-1 bg-primary rounded-full"></div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Transparent Process</h3>
                  <p className="text-muted-foreground">
                    Clear communication and honest guidance throughout your real estate journey.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-1 bg-primary rounded-full"></div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Fast Transactions</h3>
                  <p className="text-muted-foreground">
                    Streamlined process to help you close quickly and efficiently.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
