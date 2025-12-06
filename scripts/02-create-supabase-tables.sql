-- Jainson Realtech Database Schema
-- Run this SQL in your Supabase SQL Editor to create the required tables

-- Create properties table
CREATE TABLE IF NOT EXISTS properties (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  location VARCHAR(255) NOT NULL,
  city VARCHAR(255) NOT NULL DEFAULT 'Unknown',
  state VARCHAR(255) NOT NULL DEFAULT 'Unknown',
  zip_code VARCHAR(20),
  price BIGINT NOT NULL,
  property_type VARCHAR(50) NOT NULL DEFAULT 'apartment',
  bedrooms INT,
  bathrooms INT,
  area INT,
  description TEXT,
  amenities TEXT,
  image_url VARCHAR(500),
  featured BOOLEAN DEFAULT false,
  status VARCHAR(50) DEFAULT 'available' CHECK (status IN ('available', 'sold', 'pending')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create inquiries table
CREATE TABLE IF NOT EXISTS inquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  property_id UUID REFERENCES properties(id) ON DELETE SET NULL,
  propertyTitle VARCHAR(255),
  message TEXT NOT NULL,
  status VARCHAR(50) DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'resolved')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_properties_status ON properties(status);
CREATE INDEX IF NOT EXISTS idx_properties_created_at ON properties(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_inquiries_status ON inquiries(status);
CREATE INDEX IF NOT EXISTS idx_inquiries_property_id ON inquiries(property_id);

-- Enable Row Level Security (RLS)
ALTER TABLE properties ENABLE ROW LEVEL SECURITY;
ALTER TABLE inquiries ENABLE ROW LEVEL SECURITY;

-- Create policies for public access (optional - adjust based on your needs)
-- Properties: Allow public read, allow all write (adjust for production)
CREATE POLICY "Allow public select on properties" ON properties
  FOR SELECT USING (true);

CREATE POLICY "Allow public insert on properties" ON properties
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow public update on properties" ON properties
  FOR UPDATE USING (true) WITH CHECK (true);

CREATE POLICY "Allow public delete on properties" ON properties
  FOR DELETE USING (true);

-- Inquiries: Allow public read, allow all write (adjust for production)
CREATE POLICY "Allow public select on inquiries" ON inquiries
  FOR SELECT USING (true);

CREATE POLICY "Allow public insert on inquiries" ON inquiries
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow public update on inquiries" ON inquiries
  FOR UPDATE USING (true) WITH CHECK (true);

CREATE POLICY "Allow public delete on inquiries" ON inquiries
  FOR DELETE USING (true);
