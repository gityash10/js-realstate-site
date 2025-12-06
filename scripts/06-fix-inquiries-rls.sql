-- 1. RESET POLICIES (Clean Slate)
-- We drop existing policies to avoid conflicts
DROP POLICY IF EXISTS "Allow public select on inquiries" ON inquiries;
DROP POLICY IF EXISTS "Enable insert for all users" ON inquiries;
DROP POLICY IF EXISTS "Enable select for all users" ON inquiries;
DROP POLICY IF EXISTS "Admin read access" ON inquiries;

-- 2. ENABLE SECURITY
ALTER TABLE inquiries ENABLE ROW LEVEL SECURITY;

-- 3. CREATE NEW POLICIES
-- Policy A: Allow ANYONE (Public) to send a message (Insert)
CREATE POLICY "Enable insert for all users" 
ON inquiries FOR INSERT 
WITH CHECK (true);

-- Policy B: Allow ONLY ADMIN (Authenticated) to read messages
-- (For now, we use TRUE for testing, change to 'authenticated' later)
CREATE POLICY "Enable read for testing" 
ON inquiries FOR SELECT 
USING (true);

-- 4. INSERT TEST DATA (Matching YOUR columns)
INSERT INTO inquiries (
    name, 
    email, 
    phone, 
    message, 
    inquiry_type, 
    status, 
    created_at, 
    updated_at
)
VALUES (
    'Test Customer', 
    'customer@example.com', 
    '9998887777', 
    'Hello, I am interested in a property.', 
    'General Inquiry',  -- Matching your inquiry_type column
    'new', 
    NOW(), 
    NOW()
);

-- 5. VERIFY IT WORKED
SELECT * FROM inquiries ORDER BY created_at DESC LIMIT 1;