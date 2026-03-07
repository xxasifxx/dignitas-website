

# Identify and Remove Products with Invalid Images

## Analysis

The user uploaded real product photos for **Redken** only. For all other brands, images were either sourced from the web (incorrectly matched) or AI-generated (which the user has rejected as unusable). Here is the breakdown:

### Products WITH credible source images (user-uploaded Redken photos):
1. Redken Big Blowout Heat Protecting Jelly 3.4oz
2. Redken Extreme Anti-Snap Leave-In 8.5oz
3. Redken All Soft Conditioner 10.1oz
4. Redken All Soft Mega Hydramelt Leave-In 5oz
5. Redken Scalp Relief Dandruff Control Shampoo 8.5oz
6. Redken All Soft Mega Curls Conditioner 33.8oz
7. Redken All Soft Mega Curls Hydramelt Leave-In 5.1oz
8. Redken Color Extend Brownlights Shampoo 16.9oz

These 8 products stay. Their Shopify images should be updated to use the **original user-uploaded photos** (not the AI-styled versions).

### Products WITHOUT credible source images — TO DELETE (13 products):

**Mediceuticals (8):**
- Therapeutic Scalp & Hair Treatment Rinse (ID: 8335525019835)
- VIVID Natural Purifying Shampoo (ID: 8335525052603)
- Saturate Moisturizing Shampoo (ID: 8335525118139)
- Vitatin Moisturizing Conditioner (ID: 8335525150907)
- Folligen Normal Scalp & Hair Shampoo (ID: 8335525216443)
- DRI Ultimate Hold Hairspray (ID: 8335525249211)
- Bao-Med Pure Skin/Scalp/Hair Oil (ID: 8335525281979)
- SCALPRO Smoothing Brush (ID: 8335525314747)

**Derma E (3):**
- Microdermabrasion Scrub (ID: 8335525347515)
- Vitamin E Hand Repair Cream (ID: 8335525413051)
- Thickening Conditioner (ID: 8335525445819)

**Dermelect (2):**
- Smooth Upper Lip Anti-Aging Treatment (ID: 8335525478587)
- Bounce Back Forehead Line Treatment (ID: 8335525511355)

## Implementation Steps

### 1. Delete 13 Shopify products
Use `shopify--delete_product` for each Mediceuticals, Derma E, and Dermelect product listed above.

### 2. Update 8 Redken products with original user-uploaded photos
Re-style the user's original uploaded Redken photos to match the dark/gold store aesthetic (as was done successfully for the office chairs), then update each Shopify product with the correctly styled image.

### 3. Remove "Hair Tools" category tab
With SCALPRO deleted, remove the "Hair Tools" category from the `CATEGORIES` array in `Store.tsx`. The remaining tabs would be: All | Office Furniture | Hair Care | Skin Care.

### 4. Clean up unused image assets
Delete the orphaned Mediceuticals, Derma E, and Dermelect image files from `src/assets/products/`.

