# Database Migration Instructions

## Required Migration: Add Missing Columns

The application now requires new database columns to match the updated form. Follow these steps to apply the migration:

### Step 1: Open Supabase SQL Editor
1. Go to https://app.supabase.com
2. Select your project: **Jainson Realtech**
3. Click on **SQL Editor** in the left sidebar
4. Click **New Query**

### Step 2: Copy and Paste the Migration SQL
Copy the entire content from `scripts/03-add-missing-columns.sql` and paste it into the SQL editor.

The migration will:
- Add `city` column (VARCHAR, required with default 'Unknown')
- Add `state` column (VARCHAR, required with default 'Unknown')
- Add `zip_code` column (VARCHAR, optional)
- Add `featured` column (BOOLEAN, default false)
- Make `created_at` and `updated_at` columns nullable
- Set proper defaults and update existing records

### Step 3: Run the Migration
Click the **Run** button (or press Ctrl+Enter) to execute the SQL.

### Step 4: Verify Success
You should see a success message and no errors. The migration is complete!

## What Changed in the Code

### Form Updates (`components/admin/add-property-form.tsx`)
- Added `state` input field (required)
- Added `zip_code` input field (optional)
- Added `featured` checkbox to mark properties as featured
- Updated form submission to include all new fields

### Database Interface (`lib/supabase.ts`)
- Updated `Property` interface to include:
  - `zip_code?: string` (optional)
  - `featured?: boolean` (optional)
  - Made `created_at` and `updated_at` nullable

## Testing
After the migration:
1. Go to admin panel → Add Property
2. Fill in all fields including State and optionally Zip Code
3. Check the Featured Property checkbox if desired
4. Click "Add Property"
5. Verify the property is created without constraint errors

## Troubleshooting

### Error: "column already exists"
The migration includes `IF NOT EXISTS`, so this is safe to re-run.

### Error: "violates not-null constraint"
This means existing records don't have values for the new NOT NULL columns. The migration sets defaults ('Unknown' for state/city), but if you get this error:
1. Check if there are existing properties in the database
2. The migration's UPDATE statement should handle existing records
3. Try running the migration again

### Properties not saving
1. Verify all form fields are filled (especially State, which is required)
2. Check browser console for error messages
3. Verify Supabase credentials in `.env.local`
