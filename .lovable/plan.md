

# Add American Beauty Products to Dignitas Store

## Overview

Create Shopify products for the Redken, Mediceuticals, Derma E, and Dermelect items from the eBay inventory CSV, upload product images from the web, add category filtering to the store page, and create Digital Product Passport templates with "Product of USA" origin.

## Products to Create (from CSV inventory)

**Redken** (8 products):
| Product | Price | Image Source |
|---------|-------|-------------|
| Big Blowout Heat Protecting Jelly 3.4oz | $19.99 | redken.com product page |
| Extreme Anti-Snap Leave-In 8.5oz | $24.99 | redken.com |
| All Soft Conditioner 10.1oz | $17.99 | redken.com |
| All Soft Mega Hydramelt Leave-In 5oz | $22.99 | redken.com |
| Scalp Relief Dandruff Control Shampoo 8.5oz | $22.99 | redken.com |
| All Soft Mega Curls Conditioner 33.8oz | $43.90 | redken.com |
| All Soft Mega Curls Hydramelt Leave-In 5.1oz | $30.99 | redken.com |
| Color Extend Brownlights Shampoo 16.9oz | $29.99 | redken.com |

**Mediceuticals** (8 products):
| Product | Price |
|---------|-------|
| Therapeutic Scalp & Hair Treatment Rinse 8.45oz | $23.97 |
| VIVID Natural Purifying Shampoo 8.45oz | $20.99 |
| Saturate Moisturizing Shampoo 8.45oz | $20.99 |
| Vitatin Moisturizing Conditioner | $20.99 |
| Folligen Normal Scalp & Hair Shampoo | $20.99 |
| DRI Ultimate Hold Hairspray 1.5oz | $13.99 |
| Bao-Med Pure Skin/Scalp/Hair Oil 1oz | $25.99 |
| SCALPRO Smoothing Brush | $14.99 |

**Derma E** (3 products):
| Product | Price |
|---------|-------|
| Microdermabrasion Scrub 2oz | $18.99 |
| Vitamin E Hand Repair Cream | $14.99 |
| Thickening Conditioner 10oz | $11.99 |

**Dermelect** (2 products):
| Product | Price |
|---------|-------|
| Smooth Upper Lip Anti-Aging Treatment 0.5oz | $34.99 |
| Bounce Back Forehead Line Treatment 1oz | $39.00 |

## Implementation Steps

### 1. Create Shopify Products (~21 products)
- Use `shopify--create_product` for each item
- Set vendor to brand name (Redken, Mediceuticals, Derma E, Dermelect)
- Set product_type to "Hair Care", "Skin Care", or "Hair Tools"
- Pull product images from brand websites (redken.com, mediceuticals.com, dermae.com, dermelect.com) using their CDN URLs as image sources
- Prices from CSV

### 2. Add Category Tabs to Store.tsx
- Add filter tabs above the product grid: All | Office Furniture | Hair Care | Skin Care
- Use the Shopify `query` variable to filter by `product_type`
- Keep existing dark/gold aesthetic

### 3. Create Product Passport Templates
- Insert into `product_templates` for each new product
- Origin: "Product of USA"
- Brand-specific stories for Redken (L'Oreal professional), Mediceuticals (therapeutic scalp science), Derma E (clean beauty), Dermelect (anti-aging science)
- ESPR scores based on product sustainability profiles
- Materials listing ingredients/composition

### 4. Upload Product Images
- Fetch official product images from brand websites via their public CDN URLs
- Pass image URLs directly to `shopify--create_product` as `image_url`
- These become the Shopify-hosted product images used in the store and passport templates

## Technical Notes
- No database schema changes needed -- `product_templates` table already has all required columns
- Store.tsx will gain a `selectedCategory` state and pass a `query` filter to the Storefront API
- The Shopify storefront query already supports a `$query` variable for filtering

