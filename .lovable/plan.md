

# Fix the Product Page: Sell the Product, Not the Idea

## The Problems

1. **"View Digital Product Passport" links to a real unit's passport before the customer has bought anything.** This is nonsensical -- the passport is tied to a physical NFC-tagged unit. A shopper browsing online hasn't received a product yet.

2. **The passport button sits ABOVE the Add to Cart button**, pushing the actual purchase action down the page. The visual hierarchy says "look at this demo feature" instead of "buy this product."

3. **The homepage still redirects to /manufacturers** instead of /store.

## The Fix

### 1. Remove the passport unit lookup and button from ShopProduct.tsx

Delete the entire `passportUnitId` state, the Supabase lookup in `useEffect`, and the "View Digital Product Passport" button. Replace it with a small, non-interactive trust badge below the price that says something like:

> "Includes Digital Product Passport -- your purchase will be NFC-authenticated with a unique passport you can access by tapping the tag on your product."

This communicates the value proposition without linking to someone else's passport.

### 2. Reorder the product detail section

The page layout becomes:
- Product title
- Price
- Trust badge (passport included, non-clickable)
- Variant selector (if applicable)
- **Add to Cart button** (the primary CTA, prominent)
- Separator
- Product description

### 3. Make the store the homepage

Change `src/pages/Index.tsx` to redirect to `/store` instead of `/manufacturers`.

### 4. Add "Shop" link to Manufacturers page nav

Add a link back to `/store` in the Manufacturers page nav bar so visitors who land on the B2B page can easily find the actual store.

### 5. Add "Visit Store" link to ProductPassport footer

The passport page footer currently links to "/manufacturers". Add a "Shop" or "Visit Store" link to `/store` as well.

## Technical Details

### ShopProduct.tsx
- Remove: `passportUnitId` state, the Supabase import/query for `product_templates` and `product_units`, and the `Fingerprint` icon import
- Remove: The entire `{passportUnitId && (...)}` block (lines 143-149)
- Replace: The Shield trust badge (lines 138-141) stays but gets slightly updated copy to be a selling point rather than a feature label
- The Add to Cart button (lines 180-196) stays exactly where it is -- it's already below the variant selector which is correct

### Index.tsx
- Change `Navigate to="/manufacturers"` to `Navigate to="/store"`

### Manufacturers.tsx
- Add a `<Link to="/store">` "Shop" nav link next to the existing "For Manufacturers" WhatsApp link in the nav bar

### ProductPassport.tsx
- In the footer section (line 396), add a "Visit Store" link to `/store` alongside the existing "Become a Dignitas Partner" link

