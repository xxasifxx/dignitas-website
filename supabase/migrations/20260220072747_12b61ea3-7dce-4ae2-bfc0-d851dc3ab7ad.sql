
-- Step 1: Create product_templates from the existing products table structure
CREATE TABLE public.product_templates (
  id text NOT NULL PRIMARY KEY,
  name text NOT NULL,
  brand text NOT NULL,
  category text NOT NULL,
  sku text NOT NULL,
  origin text NOT NULL,
  hero_image text NOT NULL,
  brand_story text NOT NULL,
  brand_values text[] NOT NULL DEFAULT '{}'::text[],
  espr_durability integer NOT NULL DEFAULT 0,
  espr_durability_detail text NOT NULL DEFAULT ''::text,
  espr_repairability integer NOT NULL DEFAULT 0,
  espr_repairability_detail text NOT NULL DEFAULT ''::text,
  espr_energy_efficiency integer NOT NULL DEFAULT 0,
  espr_energy_efficiency_detail text NOT NULL DEFAULT ''::text,
  espr_recyclability integer NOT NULL DEFAULT 0,
  espr_recyclability_detail text NOT NULL DEFAULT ''::text,
  espr_overall_score integer NOT NULL DEFAULT 0,
  materials jsonb NOT NULL DEFAULT '[]'::jsonb,
  created_at timestamp with time zone NOT NULL DEFAULT now()
);

-- Step 2: Create product_units table
CREATE TABLE public.product_units (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  template_id text NOT NULL REFERENCES public.product_templates(id) ON DELETE CASCADE,
  tag_id text NOT NULL UNIQUE,
  serial_number text NOT NULL,
  manufactured_date date NOT NULL DEFAULT CURRENT_DATE,
  origin text,
  verified boolean NOT NULL DEFAULT true,
  notes text,
  created_at timestamp with time zone NOT NULL DEFAULT now()
);

-- Step 3: Copy existing products into product_templates
INSERT INTO public.product_templates (id, name, brand, category, sku, origin, hero_image, brand_story, brand_values, espr_durability, espr_durability_detail, espr_repairability, espr_repairability_detail, espr_energy_efficiency, espr_energy_efficiency_detail, espr_recyclability, espr_recyclability_detail, espr_overall_score, materials, created_at)
SELECT id, name, brand, category, sku, origin, hero_image, brand_story, brand_values, espr_durability, espr_durability_detail, espr_repairability, espr_repairability_detail, espr_energy_efficiency, espr_energy_efficiency_detail, espr_recyclability, espr_recyclability_detail, espr_overall_score, materials, created_at
FROM public.products;

-- Step 4: Create sample units for each existing product
INSERT INTO public.product_units (template_id, tag_id, serial_number, manufactured_date, origin, verified)
SELECT id, tag_id, sku || '-001', manufactured_date::date, origin, verified
FROM public.products;

-- Step 5: Enable RLS on both tables
ALTER TABLE public.product_templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_units ENABLE ROW LEVEL SECURITY;

-- Step 6: Public read-only policies (NFC scan consumers need to read)
CREATE POLICY "Product templates are publicly readable"
  ON public.product_templates FOR SELECT USING (true);

CREATE POLICY "Product units are publicly readable"
  ON public.product_units FOR SELECT USING (true);

-- Step 7: Drop old products table
DROP TABLE public.products;
