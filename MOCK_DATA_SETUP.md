# Adding Mock Data to Supabase

## Overview
This guide explains how to add the 3 mock properties to your Supabase database. These properties will appear throughout the application (home page, properties listing, admin portal) and can be edited or deleted later.

## Step-by-Step Instructions

### Step 1: Prerequisites
Make sure you have already run the previous migration scripts in this order:
1. ✅ `scripts/02-create-supabase-tables.sql` - Creates the initial tables
2. ✅ `scripts/03-add-missing-columns.sql` - Adds new columns (city, state, zip_code, property_type, featured, amenities)

### Step 2: Add Mock Data

1. **Go to Supabase Dashboard**
   - Visit https://app.supabase.com
   - Select your "Jainson Realtech" project

2. **Open SQL Editor**
   - Click on **SQL Editor** in the left sidebar
   - Click **New Query**

3. **Copy the Script**
   - Copy the entire content from `scripts/04-add-mock-data.sql`

4. **Paste and Run**
   - Paste the SQL into the editor
   - Click **Run** button (or press Ctrl+Enter)

5. **Verify Success**
   - You should see the message: "Successfully inserted 3 rows"
   - The SELECT query at the end will show the 3 new properties

## Mock Properties Added

### 1. Luxury Penthouse Downtown
- **Location**: Downtown District, Noida, Uttar Pradesh 201305
- **Price**: ₹2.50 Cr (₹25,000,000)
- **Type**: Apartment
- **Bedrooms**: 3 | **Bathrooms**: 2 | **Area**: 2,500 sqft
- **Featured**: Yes ✓
- **Status**: Available
- **Amenities**: 24/7 Security, Gym, Concierge, Rooftop Terrace, Smart Home, Valet Parking

### 2. Modern Family Home
- **Location**: Residential Area, Noida, Uttar Pradesh 201301
- **Price**: ₹1.20 Cr (₹12,000,000)
- **Type**: House
- **Bedrooms**: 4 | **Bathrooms**: 3 | **Area**: 3,000 sqft
- **Featured**: Yes ✓
- **Status**: Available
- **Amenities**: Swimming Pool, Home Theater, Chef Kitchen, Master Suite, Backyard Deck, Two-Car Garage

### 3. Commercial Office Space
- **Location**: Business District, Noida, Uttar Pradesh 201309
- **Price**: ₹80 L (₹8,000,000)
- **Type**: Commercial
- **Bedrooms**: N/A | **Bathrooms**: 2 | **Area**: 5,000 sqft
- **Featured**: No
- **Status**: Available
- **Amenities**: Elevator Access, High-Speed Internet, Conference Rooms, Parking, Modern HVAC, Reception Area

## Where the Mock Data Will Appear

### 1. Home Page (`/`)
- **Featured Properties Section**: Shows the 2 featured properties (Penthouse & Family Home)

### 2. Properties Listing (`/properties`)
- **All Properties Grid**: All 3 properties are searchable and filterable
- **Filters**: You can filter by price, bedrooms, city, property type

### 3. Admin Portal (`/admin/dashboard`)
- **Property Management**: All 3 properties appear in the table
- **Edit/Delete Options**: Each property has Edit (planned) and Delete buttons
- **Add More**: You can add additional properties using the "Add Property" form

## Managing Mock Data

### View in Admin Portal
1. Go to `/admin/dashboard`
2. Login with credentials (set up during admin configuration)
3. Click on "Property Management" tab
4. View all 3 mock properties in the table

### Edit Properties
Currently, the admin portal supports:
- ✅ Viewing all properties
- ✅ Deleting properties
- ⏳ Edit functionality (to be implemented)

To edit properties, you can:
1. Use Supabase dashboard directly
2. Delete and re-create with updated information
3. Wait for Edit feature implementation

### Delete Properties
1. Go to admin dashboard → Property Management
2. Find the property you want to delete
3. Click the **Delete** button (trash icon)
4. Confirm the deletion

### Add More Properties
1. Go to admin dashboard → Property Management
2. Click **Add Property** button
3. Fill in all fields:
   - Title, Price, Location
   - City, State, Zip Code
   - Property Type, Bedrooms, Bathrooms, Area
   - Description, Amenities
   - Upload images
   - Check "Featured Property" if desired
4. Click **Add Property** to save

## Database Schema Reference

The properties table now has these columns:

```sql
-- Basic Information
id (UUID, Primary Key)
title (VARCHAR)
location (VARCHAR)
city (VARCHAR)
state (VARCHAR)
zip_code (VARCHAR, optional)
property_type (VARCHAR) - 'apartment', 'house', 'commercial', 'land'

-- Property Details
price (BIGINT)
bedrooms (INT, optional)
bathrooms (INT, optional)
area (INT, optional - in sqft)

-- Content
description (TEXT, optional)
amenities (TEXT, optional - comma-separated)
image_url (VARCHAR, optional)

-- Status & Features
featured (BOOLEAN)
status (VARCHAR) - 'available', 'sold', 'pending'

-- Timestamps
created_at (TIMESTAMP, nullable)
updated_at (TIMESTAMP, nullable)
```

## Troubleshooting

### Error: "violates unique constraint"
- The properties might already exist
- Check your database and delete duplicates if needed
- Or modify the IDs/data before inserting

### Error: "column does not exist"
- Make sure migration #3 was run successfully
- All new columns should exist before adding data
- Run `03-add-missing-columns.sql` again if needed

### Properties Not Showing in Admin
- Refresh the admin page
- Check browser console for errors
- Verify Supabase credentials are correct in `.env.local`

### Images Not Displaying
- Mock properties use placeholder image URLs
- Upload real images through the Add Property form
- Or update image_url in database directly using Supabase dashboard

## Next Steps

1. ✅ Run this script to add 3 mock properties
2. ✅ View them in the admin portal and public pages
3. 🔄 Add more properties using the admin form
4. 🔄 Test editing/deleting through admin panel
5. 📝 Set up proper image storage (Supabase Storage or CDN)
6. 🔐 Configure authentication for admin access

## Scripts Summary

| Script | Purpose | Status |
|--------|---------|--------|
| `02-create-supabase-tables.sql` | Create tables and RLS policies | Required ✅ |
| `03-add-missing-columns.sql` | Add new columns (city, state, etc.) | Required ✅ |
| `04-add-mock-data.sql` | Add 3 sample properties | Optional (This Script) |

---

**Note**: These mock properties use placeholder image URLs. You can:
- Update them with real image URLs
- Use Supabase Storage for image hosting
- Replace with actual property images later
