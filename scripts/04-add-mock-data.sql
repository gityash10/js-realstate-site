-- Mock Data: Add 3 sample properties to the properties table
-- Run this SQL in your Supabase SQL Editor after running the migration scripts

-- Insert sample properties
INSERT INTO properties (
  title,
  location,
  city,
  state,
  zip_code,
  price,
  property_type,
  bedrooms,
  bathrooms,
  area,
  description,
  amenities,
  image_url,
  featured,
  status,
  created_at,
  updated_at
) VALUES
(
  'Luxury Penthouse Downtown',
  'Downtown District',
  'Noida',
  'Uttar Pradesh',
  '201305',
  25000000,
  'apartment',
  3,
  2,
  2500,
  'Stunning penthouse offering breathtaking city views. Features floor-to-ceiling windows, modern amenities, and premium finishes throughout.',
  '24/7 Security, Gym & Fitness Center, Concierge Service, Rooftop Terrace, Smart Home System, Valet Parking',
  '/luxury-penthouse-downtown.jpg',
  true,
  'available',
  NOW(),
  NOW()
),
(
  'Modern Family Home',
  'Residential Area',
  'Noida',
  'Uttar Pradesh',
  '201301',
  12000000,
  'house',
  4,
  3,
  3000,
  'Beautiful modern home with spacious rooms, open floor plan, and a large backyard. Perfect for families looking for comfort and space.',
  'Swimming Pool, Home Theater, Chef Kitchen, Master Suite, Backyard Deck, Two-Car Garage',
  '/modern-family-home.png',
  true,
  'available',
  NOW(),
  NOW()
),
(
  'Commercial Office Space',
  'Business District',
  'Noida',
  'Uttar Pradesh',
  '201309',
  8000000,
  'commercial',
  NULL,
  2,
  5000,
  'Prime commercial space ideal for offices, startups, and businesses. Well-lit and professionally designed with flexible lease terms.',
  'Elevator Access, High-Speed Internet, Conference Rooms, Parking Lot, Modern HVAC, Reception Area',
  '/commercial-office-space.png',
  false,
  'available',
  NOW(),
  NOW()
);

-- Verify the data was inserted
SELECT id, title, city, state, price, property_type, featured, status FROM properties ORDER BY created_at DESC;
