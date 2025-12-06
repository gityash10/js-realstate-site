-- Migration: Add missing columns to properties table
-- Run this SQL in your Supabase SQL Editor

-- Add missing columns to properties table
ALTER TABLE properties
ADD COLUMN IF NOT EXISTS city VARCHAR(255) NOT NULL DEFAULT 'Unknown',
ADD COLUMN IF NOT EXISTS state VARCHAR(255) NOT NULL DEFAULT 'Unknown',
ADD COLUMN IF NOT EXISTS zip_code VARCHAR(20),
ADD COLUMN IF NOT EXISTS property_type VARCHAR(50) NOT NULL DEFAULT 'apartment',
ADD COLUMN IF NOT EXISTS featured BOOLEAN DEFAULT false;

-- Handle amenities column - drop if it exists and recreate as TEXT
ALTER TABLE properties DROP COLUMN IF EXISTS amenities CASCADE;
ALTER TABLE properties ADD COLUMN amenities TEXT;

-- Make created_at and updated_at nullable
ALTER TABLE properties
ALTER COLUMN created_at DROP NOT NULL,
ALTER COLUMN updated_at DROP NOT NULL,
ALTER COLUMN created_at SET DEFAULT NULL,
ALTER COLUMN updated_at SET DEFAULT NULL;

-- Update existing records to have proper timestamps
UPDATE properties
SET created_at = NOW(), updated_at = NOW()
WHERE created_at IS NULL;
