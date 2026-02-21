

# Replace Shop with Pre-Launch Waitlist

## What's Changing

The entire product grid section gets replaced with a "Coming Soon" waitlist signup. No more Shopify product fetching, cart buttons, or product cards. The page becomes a pure awareness/lead-capture landing page.

## Page Structure (top to bottom)

1. **Nav** -- stays the same but remove the CartDrawer (nothing to buy yet). Keep the "For Manufacturers" link.
2. **Hero carousel** -- stays exactly as-is. Lifestyle images, auto-advance, overlay text.
3. **Waitlist section** (replaces products) -- centered card with:
   - Headline: "Be the First to Know"
   - Subtext explaining Dignitas is launching soon, NFC-authenticated products, etc.
   - Simple form: phone OR email (one field with a toggle/tab to switch between "Email" and "Phone")
   - Submit button styled with the gold gradient
   - Success state: "You're on the list!" confirmation message
4. **Footer** -- stays as-is

## Database

Create a new `waitlist_signups` table to store leads:
- `id` (uuid, primary key)
- `created_at` (timestamptz, default now())
- `contact_type` (text -- "email" or "phone")
- `contact_value` (text -- the actual email or phone number)
- `source` (text, default "store" -- for tracking where signups came from)

RLS: allow anonymous inserts only (same pattern as `manufacturer_leads`). No select/update/delete for anonymous users.

## Code Changes

### Store.tsx
- Remove all Shopify imports (`storefrontApiRequest`, `PRODUCTS_QUERY`, `ShopifyProduct`)
- Remove cart store imports and `CartDrawer`
- Remove product fetching `useEffect`, `handleAddToCart`, product state, loading state
- Keep: hero carousel, nav (minus cart), footer, analytics
- Replace the products section with the waitlist signup form
- Form uses `react-hook-form` + `zod` for validation (email format or phone format depending on selected tab)
- On submit, insert into `waitlist_signups` via the database client
- Show success toast + inline confirmation

### ShopProduct.tsx
- Not removed, but becomes inaccessible since no product cards link to it. Could add a redirect to /store if someone hits it directly.

## Auction Question

Shopify does not support auctions natively. It's a fixed-price platform. Auctions would require either a third-party Shopify app or a fully custom auction system built with your database and backend functions. This is feasible but a separate project -- the waitlist will help validate demand first.

## Technical Details

### New table migration SQL
```sql
CREATE TABLE public.waitlist_signups (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at timestamptz NOT NULL DEFAULT now(),
  contact_type text NOT NULL,
  contact_value text NOT NULL,
  source text NOT NULL DEFAULT 'store'
);

ALTER TABLE public.waitlist_signups ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow anonymous inserts"
  ON public.waitlist_signups
  FOR INSERT
  TO anon
  WITH CHECK (true);
```

### Store.tsx waitlist form
- Two tabs: "Email" / "Phone" using simple button toggles (not full Radix tabs)
- Zod schema switches validation based on selected tab:
  - Email: `z.string().email()`
  - Phone: `z.string().min(7).max(20).regex(/^[+\d\s()-]+$/)`
- Submit inserts into `waitlist_signups` with `contact_type` and `contact_value`
- Success state replaces the form with a checkmark + "You're on the list" message
- Analytics event tracked: `waitlist_signup` with `contact_type`

### Files modified
- `src/pages/Store.tsx` -- major rewrite (waitlist replaces products)
- New database migration for `waitlist_signups` table

