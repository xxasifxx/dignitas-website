CREATE TABLE public.custom_order_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  category TEXT NOT NULL,
  description TEXT NOT NULL,
  quantity INTEGER,
  reference_notes TEXT
);

ALTER TABLE public.custom_order_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow anonymous inserts"
  ON public.custom_order_requests
  FOR INSERT
  WITH CHECK (true);