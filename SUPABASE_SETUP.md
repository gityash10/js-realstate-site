# Supabase Setup Guide

## Overview
This application uses Supabase for data management. The following components are integrated:
- **Property Management** - CRUD operations for properties
- **Inquiry Management** - Manage property inquiries from customers

## Prerequisites
1. A Supabase account (create at https://supabase.com)
2. A Supabase project created

## Setup Steps

### 1. Create Tables in Supabase

Navigate to your Supabase project dashboard and create the following tables:

#### **properties** table
```sql
CREATE TABLE properties (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  location VARCHAR(255) NOT NULL,
  price BIGINT NOT NULL,
  bedrooms INT,
  bathrooms INT,
  area INT,
  description TEXT,
  image_url VARCHAR(500),
  status VARCHAR(50) DEFAULT 'available' CHECK (status IN ('available', 'sold', 'pending')),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

#### **inquiries** table
```sql
CREATE TABLE inquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  property_id UUID REFERENCES properties(id) ON DELETE SET NULL,
  propertyTitle VARCHAR(255),
  message TEXT NOT NULL,
  status VARCHAR(50) DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'resolved')),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### 2. Configure Environment Variables

1. Go to your Supabase project settings
2. Find your **Project URL** and **Anon Key** (under API Settings)
3. Update `.env.local` in the project root:

```env
NEXT_PUBLIC_SUPABASE_URL=your_project_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
```

### 3. Enable Row Level Security (RLP) - Optional but Recommended

For production environments, enable RLP on your tables:

1. Go to **Authentication** > **Policies** in Supabase Dashboard
2. Create policies for public read/write access or implement authentication

Example policy for public read access:
```sql
CREATE POLICY "Enable read access for all users" ON properties
  FOR SELECT USING (true);
```

### 4. Install Dependencies

The Supabase client is already installed. If needed, reinstall:
```bash
npm install @supabase/supabase-js
```

## Usage

### Fetching Properties
```typescript
import { fetchProperties } from '@/lib/supabase'

const properties = await fetchProperties()
```

### Adding a Property
```typescript
import { addProperty } from '@/lib/supabase'

await addProperty({
  title: "Luxury Home",
  location: "Downtown",
  price: 2500000,
  bedrooms: 3,
  status: "available"
})
```

### Deleting a Property
```typescript
import { deleteProperty } from '@/lib/supabase'

await deleteProperty(propertyId)
```

### Fetching Inquiries
```typescript
import { fetchInquiries } from '@/lib/supabase'

const inquiries = await fetchInquiries()
```

### Updating Inquiry Status
```typescript
import { updateInquiryStatus } from '@/lib/supabase'

await updateInquiryStatus(inquiryId, 'contacted')
```

## Files Modified
- `.env.local` - Supabase credentials
- `lib/supabase.ts` - Supabase client and helper functions
- `components/admin/property-management.tsx` - Integrated Supabase fetch/delete
- `components/admin/inquiry-management.tsx` - Integrated Supabase fetch/update/delete

## Testing
1. Start the dev server: `npm run dev`
2. Navigate to the admin dashboard
3. Add a property and verify it appears in your Supabase database
4. Submit an inquiry and check the inquiries table

## Troubleshooting

### "Module not found: @supabase/supabase-js"
```bash
npm install @supabase/supabase-js
```

### Environment variables not loading
- Make sure `.env.local` is in the project root
- Restart the dev server after updating `.env.local`

### Database queries returning empty
- Check that environment variables are correctly set
- Verify table names match in Supabase and code
- Check Row Level Security policies if implemented

## Security Notes
- Never commit `.env.local` to version control
- The `NEXT_PUBLIC_SUPABASE_ANON_KEY` is intentionally public (for client-side auth)
- Implement proper authentication for admin operations in production
- Use RLS policies to control data access

## Additional Resources
- [Supabase Documentation](https://supabase.com/docs)
- [Supabase JavaScript SDK](https://supabase.com/docs/reference/javascript/introduction)
