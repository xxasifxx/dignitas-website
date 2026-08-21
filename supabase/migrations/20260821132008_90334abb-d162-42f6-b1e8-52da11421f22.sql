CREATE TABLE public.brand_applications (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  brand_slug text NOT NULL UNIQUE,
  brand_name text NOT NULL,
  contact_name text NOT NULL,
  email text NOT NULL,
  phone text,
  country text,
  category text,
  product_count integer,
  markets text,
  notes text,
  status text NOT NULL DEFAULT 'pending'
);

CREATE INDEX brand_applications_slug_idx ON public.brand_applications (brand_slug);

GRANT INSERT ON public.brand_applications TO anon, authenticated;
GRANT ALL ON public.brand_applications TO service_role;

ALTER TABLE public.brand_applications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit a brand application"
  ON public.brand_applications FOR INSERT TO anon, authenticated WITH CHECK (true);

-- Slug availability is checked through a security-definer function so the
-- table itself stays unreadable (no lead harvesting).
CREATE OR REPLACE FUNCTION public.is_brand_slug_available(_slug text)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT NOT EXISTS (SELECT 1 FROM public.brand_applications WHERE brand_slug = lower(_slug));
$$;

GRANT EXECUTE ON FUNCTION public.is_brand_slug_available(text) TO anon, authenticated;