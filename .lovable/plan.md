

# Made-to-Order Page with Video Hero

## Overview

A new `/custom` page where visitors request custom-made textiles or sport goods. Features the uploaded product video as a hero background, a three-step "How It Works" section, and an intake form that saves to the database.

## What the Visitor Sees

1. **Video Hero** -- The uploaded MP4 plays as a looping background behind the "Made to Order" headline. Short copy: "Tell us what you want. We'll design it, you approve it, we produce it -- complete with its own NFC-authenticated Digital Product Passport."

2. **How It Works** -- Three steps with icons:
   - **Share Your Idea** -- Fill out the form with what you're looking for
   - **Review the Design** -- We send you a design for approval
   - **We Produce It** -- Your custom product, with its own digital passport and NFC tag

3. **Intake Form** -- Fields:
   - Name (required)
   - Email (required)
   - Phone (optional)
   - Category: Textiles / Sport Goods (radio buttons, required)
   - What are you looking for? (textarea, required)
   - Quantity (optional number)
   - References or inspiration (optional textarea)
   - Submit button with loading/success states

4. **Success State** -- Confirmation message after submission, same pattern as the manufacturer lead form.

## Technical Details

### 1. Copy video to project

Copy `user-uploads://new_incoming_product_2.mp4` to `public/videos/custom-hero.mp4` so it can be used as a background video element.

### 2. New database table: `custom_order_requests`

```sql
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
```

### 3. New page: `src/pages/CustomOrder.tsx`

- Same dark theme, nav bar, footer, and `framer-motion` fadeUp animations as the existing pages
- Video element with `autoPlay`, `muted`, `loop`, `playsInline` as hero background
- `zod` validation for form fields
- Supabase insert on submit
- Analytics tracking via `useAnalytics("/custom")`
- Toast notification on success/error

### 4. Route in `src/App.tsx`

- Import `CustomOrder` and add `<Route path="/custom" element={<CustomOrder />} />`

### 5. Navigation

- Add a "Made to Order" nav link in the site header (matching existing nav pattern on the Manufacturers/Store pages)

