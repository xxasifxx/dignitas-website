
-- Create manufacturer_leads table
CREATE TABLE public.manufacturer_leads (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  company TEXT NOT NULL,
  email TEXT NOT NULL,
  category TEXT,
  phone TEXT,
  message TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.manufacturer_leads ENABLE ROW LEVEL SECURITY;

-- Insert-only policy for anonymous users
CREATE POLICY "Allow anonymous inserts" ON public.manufacturer_leads
  FOR INSERT WITH CHECK (true);

-- Create page_events table
CREATE TABLE public.page_events (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  event_type TEXT NOT NULL,
  page TEXT NOT NULL,
  metadata JSONB DEFAULT '{}'::jsonb,
  session_id TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.page_events ENABLE ROW LEVEL SECURITY;

-- Insert-only policy for anonymous users
CREATE POLICY "Allow anonymous inserts" ON public.page_events
  FOR INSERT WITH CHECK (true);
