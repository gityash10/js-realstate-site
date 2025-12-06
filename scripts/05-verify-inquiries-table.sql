-- Verify Inquiries Table Setup
-- Run this SQL in your Supabase SQL Editor to check the inquiries table

-- 1. Check if inquiries table exists and show its structure
SELECT table_name FROM information_schema.tables 
WHERE table_schema = 'public' AND table_name = 'inquiries';

-- 2. Describe the inquiries table structure
SELECT 
  column_name, 
  data_type, 
  is_nullable, 
  column_default 
FROM information_schema.columns 
WHERE table_schema = 'public' AND table_name = 'inquiries'
ORDER BY ordinal_position;

-- 3. Check RLS policies on inquiries table
SELECT 
  tablename, 
  policyname, 
  permissive, 
  roles, 
  qual, 
  with_check 
FROM pg_policies 
WHERE tablename = 'inquiries';

-- 4. Test insert a sample inquiry
INSERT INTO inquiries (name, email, phone, property_id, propertyTitle, message, status)
VALUES ('Test User', 'test@example.com', '+91-1234567890', NULL, 'Test Property', 'This is a test inquiry', 'new')
RETURNING id, name, email, propertyTitle, created_at;

-- 5. Verify the inquiry was inserted
SELECT * FROM inquiries ORDER BY created_at DESC LIMIT 5;
