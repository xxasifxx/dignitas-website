
-- Products table for Digital Product Passports
CREATE TABLE public.products (
  id text PRIMARY KEY,
  name text NOT NULL,
  brand text NOT NULL,
  category text NOT NULL,
  sku text NOT NULL,
  manufactured_date date NOT NULL,
  origin text NOT NULL,
  tag_id text NOT NULL UNIQUE,
  verified boolean NOT NULL DEFAULT true,
  hero_image text NOT NULL,
  brand_story text NOT NULL,
  brand_values text[] NOT NULL DEFAULT '{}',
  espr_durability integer NOT NULL DEFAULT 0,
  espr_repairability integer NOT NULL DEFAULT 0,
  espr_energy_efficiency integer NOT NULL DEFAULT 0,
  espr_recyclability integer NOT NULL DEFAULT 0,
  espr_overall_score integer NOT NULL DEFAULT 0,
  espr_durability_detail text NOT NULL DEFAULT '',
  espr_repairability_detail text NOT NULL DEFAULT '',
  espr_energy_efficiency_detail text NOT NULL DEFAULT '',
  espr_recyclability_detail text NOT NULL DEFAULT '',
  materials jsonb NOT NULL DEFAULT '[]'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Public read access (anyone with NFC tag can view)
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Products are publicly readable"
  ON public.products FOR SELECT
  USING (true);

-- No public insert/update/delete (admin only via service role)
