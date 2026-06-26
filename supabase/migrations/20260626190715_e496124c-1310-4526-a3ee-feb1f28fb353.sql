CREATE TABLE public.venture_applications (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  company TEXT NOT NULL,
  monthly_capacity_usd INTEGER,
  product_category TEXT,
  current_export_channels TEXT,
  why TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

GRANT INSERT ON public.venture_applications TO anon, authenticated;
GRANT ALL ON public.venture_applications TO service_role;

ALTER TABLE public.venture_applications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit a venture application"
  ON public.venture_applications
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);