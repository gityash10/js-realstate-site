import { createBrowserClient } from "@supabase/ssr"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ""
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ""

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn("Supabase environment variables are not set. Please configure NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY")
}

export const supabase = createBrowserClient(supabaseUrl, supabaseAnonKey)

// Types
export interface Property {
  id: string
  title: string
  name?: string
  email?: string
  phone?: string
  message?: string
  inquiry_type?: string
  location: string
  city: string
  state: string
  zip_code?: string
  property_type: string
  price: number
  bedrooms: number
  bathrooms?: number
  area?: number
  description?: string
  amenities?: string
  image_url?: string
  featured?: boolean
  status: "available" | "sold" | "pending" | "new" | "contacted"
  created_at?: string | null
  updated_at?: string | null
}

export interface Inquiry {
  id: string
  name: string
  email: string
  phone: string
  message: string
  property_id?: string | null
  inquiry_type?: string
  status: "new" | "contacted" | "resolved"
  created_at: string
  updated_at: string
}

// Property functions
export async function fetchProperties() {
  try {
    const { data, error } = await supabase
      .from("properties")
      .select("*")
      .order("created_at", { ascending: false })

    if (error) throw error
    return data as Property[]
  } catch (error) {
    console.error("Error fetching properties:", error)
    return []
  }
}

export async function addProperty(property: Omit<Property, "id" | "created_at" | "updated_at">) {
  try {
    const { data, error } = await supabase
      .from("properties")
      .insert([property])
      .select()

    if (error) {
      console.error("Supabase insert error:", error.message, error.details, error.code)
      throw new Error(`Failed to add property: ${error.message}`)
    }
    return data[0] as Property
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error)
    console.error("Error adding property:", errorMessage)
    throw error
  }
}

export async function updateProperty(id: string, property: Partial<Property>) {
  try {
    const { data, error } = await supabase
      .from("properties")
      .update(property)
      .eq("id", id)
      .select()

    if (error) throw error
    return data[0] as Property
  } catch (error) {
    console.error("Error updating property:", error)
    throw error
  }
}

export async function deleteProperty(id: string) {
  try {
    const { error } = await supabase.from("properties").delete().eq("id", id)

    if (error) throw error
  } catch (error) {
    console.error("Error deleting property:", error)
    throw error
  }
}

// Inquiry functions
export async function fetchInquiries() {
  try {
    const { data, error } = await supabase
      .from("inquiries")
      .select("*")
      .order("created_at", { ascending: false })

    if (error) throw error
    return data as Inquiry[]
  } catch (error) {
    console.error("Error fetching inquiries:", error)
    return []
  }
}

export async function addInquiry(inquiry: Omit<Inquiry, "id" | "created_at" | "updated_at">) {
  try {
    const { data, error } = await supabase
      .from("inquiries")
      .insert([{
        name: inquiry.name,
        email: inquiry.email,
        phone: inquiry.phone,
        message: inquiry.message,
        property_id: inquiry.property_id || null,
        inquiry_type: inquiry.inquiry_type || null,
        status: inquiry.status,
      }])
      .select()

    if (error) {
      console.error("Supabase inquiry insert error:", error.message, error.details, error.code)
      throw new Error(`Failed to add inquiry: ${error.message}`)
    }
    return data[0] as Inquiry
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error)
    console.error("Error adding inquiry:", errorMessage)
    throw error
  }
}

export async function updateInquiryStatus(id: string, status: Inquiry["status"]) {
  try {
    const { data, error } = await supabase
      .from("inquiries")
      .update({ status, updated_at: new Date().toISOString() })
      .eq("id", id)
      .select()

    if (error) throw error
    return data[0] as Inquiry
  } catch (error) {
    console.error("Error updating inquiry status:", error)
    throw error
  }
}

export async function deleteInquiry(id: string) {
  try {
    const { error } = await supabase.from("inquiries").delete().eq("id", id)

    if (error) throw error
  } catch (error) {
    console.error("Error deleting inquiry:", error)
    throw error
  }
}
