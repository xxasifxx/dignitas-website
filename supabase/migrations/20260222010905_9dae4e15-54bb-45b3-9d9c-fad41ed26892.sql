ALTER TABLE public.product_units ADD COLUMN first_owner TEXT DEFAULT NULL;

UPDATE public.product_units SET first_owner = 'Ayesha Malik' WHERE tag_id = 'NFC-7A3F-B2C1';