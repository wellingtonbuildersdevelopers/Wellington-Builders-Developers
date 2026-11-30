
-- WELLINGTON BUILDERS CONTACT & REVIEWS

-- Contact Us table
CREATE TABLE IF NOT EXISTS public.contacts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    subject TEXT,
    message TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Reviews table
CREATE TABLE IF NOT EXISTS public.reviews (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    rating INT NOT NULL CHECK (rating BETWEEN 1 AND 5),
    comment TEXT NOT NULL,
    approved BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;

-- Contact submission policy
CREATE POLICY "Public can submit contact forms"
ON public.contacts
FOR INSERT
TO anon, authenticated
WITH CHECK (
    length(trim(name)) BETWEEN 2 AND 100
    AND length(trim(email)) BETWEEN 5 AND 254
    AND length(message) BETWEEN 10 AND 5000
);

-- Review submission policy
CREATE POLICY "Public can submit pending reviews"
ON public.reviews
FOR INSERT
TO anon, authenticated
WITH CHECK (
    approved = FALSE
    AND length(trim(name)) BETWEEN 2 AND 100
    AND length(trim(comment)) BETWEEN 5 AND 2000
    AND rating BETWEEN 1 AND 5
);

-- Display approved reviews only
CREATE POLICY "Public can view approved reviews"
ON public.reviews
FOR SELECT
TO anon, authenticated
USING (approved = TRUE);

-- Permissions
GRANT INSERT ON public.contacts TO anon, authenticated;
GRANT INSERT ON public.reviews TO anon, authenticated;
GRANT SELECT ON public.reviews TO anon, authenticated;