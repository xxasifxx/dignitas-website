-- Replace the security-definer availability check with a slim public registry
-- of reserved slugs, so nothing about the applications themselves is exposed.
DROP FUNCTION IF EXISTS public.is_brand_slug_available(text);

CREATE TABLE public.brand_slugs (
  slug text NOT NULL PRIMARY KEY,
  created_at timestamp with time zone NOT NULL DEFAULT now()
);

GRANT SELECT ON public.brand_slugs TO anon, authenticated;
GRANT ALL ON public.brand_slugs TO service_role;

ALTER TABLE public.brand_slugs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Reserved brand URLs are publicly readable"
  ON public.brand_slugs FOR SELECT TO anon, authenticated USING (true);

CREATE OR REPLACE FUNCTION public.register_brand_slug()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  NEW.brand_slug := lower(NEW.brand_slug);
  INSERT INTO public.brand_slugs (slug) VALUES (NEW.brand_slug);
  RETURN NEW;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.register_brand_slug() FROM anon, authenticated, public;

CREATE TRIGGER brand_applications_register_slug
  BEFORE INSERT ON public.brand_applications
  FOR EACH ROW EXECUTE FUNCTION public.register_brand_slug();