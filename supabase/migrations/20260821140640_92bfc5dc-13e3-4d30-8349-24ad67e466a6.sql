CREATE TABLE public.pipeline_leads (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  company_name text NOT NULL,
  contact_name text NOT NULL,
  email text NOT NULL,
  phone text,
  country text,
  product_category text,
  price_point text,
  monthly_capacity text,
  target_markets text[] NOT NULL DEFAULT '{}',
  pipeline_sources text[] NOT NULL DEFAULT '{}',
  assets text[] NOT NULL DEFAULT '{}',
  budget_band text,
  timeline text,
  notes text,
  readiness_score integer NOT NULL DEFAULT 0,
  readiness_tier text NOT NULL DEFAULT 'unknown',
  stage text NOT NULL DEFAULT 'new',
  owner_note text,
  source_path text,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now()
);

GRANT INSERT ON public.pipeline_leads TO anon;
GRANT INSERT ON public.pipeline_leads TO authenticated;
GRANT ALL ON public.pipeline_leads TO service_role;

ALTER TABLE public.pipeline_leads ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit a pipeline lead"
  ON public.pipeline_leads FOR INSERT TO anon, authenticated
  WITH CHECK (true);

CREATE INDEX pipeline_leads_stage_created_idx ON public.pipeline_leads (stage, created_at DESC);

CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$ BEGIN NEW.updated_at = now(); RETURN NEW; END; $$
LANGUAGE plpgsql SET search_path = public;

CREATE TRIGGER update_pipeline_leads_updated_at
BEFORE UPDATE ON public.pipeline_leads
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();