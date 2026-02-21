CREATE TABLE public.waitlist_signups (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at timestamptz NOT NULL DEFAULT now(),
  contact_type text NOT NULL,
  contact_value text NOT NULL,
  source text NOT NULL DEFAULT 'store'
);

ALTER TABLE public.waitlist_signups ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow anonymous inserts"
  ON public.waitlist_signups
  FOR INSERT
  TO anon
  WITH CHECK (true);