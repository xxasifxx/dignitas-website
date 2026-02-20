

# Make It Real: Create Shopify Products from Existing Templates + Shopify-Driven Template Wizard

## What's Happening

Your two existing product templates ("Heritage Leather Weekender" and "Meridian Ceramic Timepiece") are currently fake — they exist only in your database with stock photos. Your Shopify store has zero products. This plan fixes both problems at once.

## Step 1: Create Real Shopify Products

Using the Shopify product creation tools, we'll create both products on your actual Shopify store right now:

**Product 1: Heritage Leather Weekender**
- Title: Heritage Leather Weekender
- Vendor: Artisan & Co.
- Type: Fashion & Accessories
- Price: TBD (you'll set this)
- Description: From the existing brand story
- Tags: Handcrafted, Sustainable Leather, Fair Wages, Zero Waste

**Product 2: Meridian Ceramic Timepiece**
- Title: Meridian Ceramic Timepiece
- Vendor: Kairos Watches
- Type: Accessories & Jewelry
- Description: From the existing brand story
- Tags: Conflict-Free, Solar Movement, Lifetime Warranty, Carbon Neutral

After creation, we'll update both `product_templates` records in the database with their real `shopify_product_id` values, linking the passports to the live store.

## Step 2: Rework the Template Creation Form

Replace the current manual-entry form with a Shopify-first wizard:

1. **Fetch live Shopify products** using the existing `storefrontApiRequest` from `src/lib/shopify.ts`
2. **Show a dropdown** of Shopify products that don't already have templates
3. **Auto-fill** name, brand (vendor), category (product type), hero image (first image URL), description (into brand story), SKU (first variant), and `shopify_product_id` when a product is selected
4. **Admin only fills in** ESPR scores, origin, brand values, and detail texts (compliance data that Shopify doesn't know about)
5. **Keep a "Manual Entry" toggle** as a fallback for edge cases

## Step 3: Update Hero Images

Once the Shopify products have real images (uploaded through Shopify admin or provided at creation), the templates' `hero_image` URLs will point to actual Shopify CDN URLs instead of Unsplash stock photos.

## Technical Details

### Shopify Product Creation
- Use the `create_shopify_product` tool to create both products
- Capture the returned Shopify product IDs
- Update `product_templates` via the `admin-data` edge function POST (upsert) with the real `shopify_product_id`

### AdminDashboard.tsx Changes
- Import `storefrontApiRequest` and `PRODUCTS_QUERY` from `@/lib/shopify`
- Add state: `shopifyProducts`, `selectedShopifyProduct`, `loadingShopify`
- On template tab open, fetch all Shopify products via Storefront API
- Filter out products whose GIDs already exist in `templates[].shopify_product_id`
- Replace the top half of the form (ID, Name, Brand, Category, SKU, Hero Image, Shopify ID) with a single product selector
- When selected, auto-populate `newTmpl` state from the Shopify product data
- Keep ESPR scores, origin, brand values, and detail text fields as manual inputs
- Add a small "Enter manually instead" link that reveals the old fields

### No Backend or Database Changes Needed
- The edge function already handles upsert for `product_templates`
- The `shopify_product_id` column already exists
- The Storefront API is already configured in `src/lib/shopify.ts`

