ALTER TABLE public.brand_applications
  ADD COLUMN IF NOT EXISTS portal_token text NOT NULL DEFAULT encode(gen_random_bytes(16), 'hex');

ALTER TABLE public.product_templates
  ADD COLUMN IF NOT EXISTS brand_slug text;

CREATE INDEX IF NOT EXISTS product_templates_brand_slug_idx ON public.product_templates (brand_slug);
CREATE INDEX IF NOT EXISTS brand_applications_slug_idx ON public.brand_applications (brand_slug);

CREATE TABLE IF NOT EXISTS public.intake_step_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id text NOT NULL,
  wizard text NOT NULL,
  step integer NOT NULL,
  step_label text,
  action text NOT NULL,
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT INSERT ON public.intake_step_events TO anon, authenticated;
GRANT ALL ON public.intake_step_events TO service_role;
ALTER TABLE public.intake_step_events ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can log intake steps"
  ON public.intake_step_events FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);