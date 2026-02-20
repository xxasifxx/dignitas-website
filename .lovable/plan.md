

# Link Shopify Products to Product Templates + Polish Admin Unit Registration

## What's Changing

### 1. Add `shopify_product_id` column to `product_templates`
A new nullable text column will be added to `product_templates` so each template can reference its Shopify listing. This enables the Shopify product detail page to show a "View Product Passport" link for any unit of that product line.

### 2. Show Shopify Product ID in Admin Templates table
The admin dashboard's Templates sub-tab will display the linked Shopify product ID (if set) and allow future editing.

### 3. Link Shopify store pages to passports
On the Shopify product detail page (`ShopProduct.tsx`), look up if a `product_template` has a matching `shopify_product_id`. If found, show a "View Product Passport" badge/link that takes the user to a random unit's passport page for that template (demonstrating the connection).

### 4. Unit creation form already exists
The admin dashboard already has a working "Register New Unit" form with template selector, NFC Tag ID, and Serial Number fields. No additional work needed here -- it was implemented in the previous step.

## Technical Details

### Database Migration
```sql
ALTER TABLE product_templates
  ADD COLUMN shopify_product_id text DEFAULT NULL;
```
No RLS changes needed -- the column inherits the existing public SELECT policy.

### Edge Function Update (`admin-data/index.ts`)
- Include `shopify_product_id` in template CRUD operations (already handled by `select("*")` and `upsert`)
- No changes needed -- the existing upsert and select calls will automatically pick up the new column

### Frontend Changes

**`AdminDashboard.tsx`**:
- Add `shopify_product_id` to the `AdminTemplate` interface
- Show a "Shopify ID" column in the Templates table
- The existing unit creation form is already complete

**`ShopProduct.tsx`**:
- After loading the Shopify product, query `product_templates` where `shopify_product_id` matches the Shopify product's global ID
- If a template is found, query `product_units` for that template to get a unit ID
- Show a "View Digital Product Passport" button linking to `/product/:unitId`

**`src/integrations/supabase/types.ts`**:
- Will be auto-updated after migration -- no manual edits

