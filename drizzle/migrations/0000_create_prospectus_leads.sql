CREATE TABLE public.prospectus_leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  email text NOT NULL,
  name text,
  role text NOT NULL,
  question text NOT NULL,
  path_slugs text[] NOT NULL DEFAULT '{}',
  stage text NOT NULL DEFAULT 'new',
  owner_note text
);
GRANT ALL ON public.prospectus_leads TO service_role;
ALTER TABLE public.prospectus_leads ENABLE ROW LEVEL SECURITY;