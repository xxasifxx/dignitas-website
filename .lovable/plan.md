

# Restructuring Product Passports: From Product Lines to Individual Units

## The Problem

The current `products` table treats each entry as a **product type** (e.g., "Heritage Leather Weekender"). But in reality, Dignitas sells physical products where **each individual unit** has its own NFC tag and its own unique Digital Product Passport. If you sell 50 weekender bags, there should be 50 separate passport records — each with a unique NFC tag ID, serial number, and manufacture date.

## The New Data Model

We will split the current single `products` table into two tables:

- **`product_templates`** — The product *line* definition (brand info, ESPR scores, materials, brand story). These are shared across all units of the same product.
- **`product_units`** — Individual physical items, each with a unique NFC tag ID, serial number, and a reference back to its template.

```text
+---------------------+          +---------------------+
| product_templates   |          | product_units       |
|---------------------|          |---------------------|
| id (text, PK)       |<----+   | id (uuid, PK)       |
| name                |     |   | template_id (FK)     |
| brand               |     +---| tag_id (unique)      |
| category            |         | serial_number        |
| sku                  |         | manufactured_date    |
| origin              |         | origin               |
| hero_image           |         | verified (bool)      |
| brand_story          |         | notes (text)         |
| brand_values         |         | created_at           |
| espr_* scores        |         +---------------------+
| materials (jsonb)    |
| created_at           |
+---------------------+
```

The NFC tag on each physical product links to `/product/:unit_id`, which loads the unit's data plus its template's ESPR scores, materials, and brand info.

## Implementation Steps

### 1. Database Migration
- Rename `products` to `product_templates` (or create new + migrate data)
- Create `product_units` table with columns: `id` (uuid), `template_id` (FK to product_templates), `tag_id` (unique text), `serial_number` (text), `manufactured_date` (date), `origin` (text, optional override), `verified` (bool), `notes` (text), `created_at`
- Public read-only RLS on both tables (consumers scan NFC tags and need to read)
- Migrate the two existing records into `product_templates`, then create corresponding sample units

### 2. Update ProductPassport.tsx
- The `:id` param now refers to a `product_units.id` (or `tag_id` for NFC lookups)
- Query `product_units` joined with `product_templates` to get both the unit-specific data (tag ID, serial, date) and the template data (ESPR, materials, brand)
- Display the unit's unique serial number and tag ID alongside the template's shared ESPR/materials info

### 3. Update Admin Dashboard
- Replace the current "Products" tab with two sub-sections:
  - **Product Templates**: manage product lines (ESPR scores, materials, brand story)
  - **Product Units**: list all individual physical units, their tag IDs, serial numbers, and which template they belong to. This is where admins register new NFC tags to specific product lines.
- Add ability to create new units (assign a tag ID + serial to a template)
- Delete individual units

### 4. Update Edge Function (admin-data)
- Add `product_templates` and `product_units` table support for CRUD
- Update the `stats` endpoint to return both tables
- Support creating/deleting units

### 5. Shopify Integration Point
- The Shopify store sells product *lines* (templates). Each Shopify product corresponds to a `product_template`.
- Optionally add a `shopify_product_id` column to `product_templates` so the admin can link a template to its Shopify listing. This is a future enhancement but the schema will be ready for it.

## What the Storefront Experience Becomes

- **Store page** (`/store`): Shows Shopify products (product lines) as before
- **NFC scan** (`/product/:unitId`): Shows a passport for that *specific physical item*, including its unique serial number, tag ID, manufacture date, plus the shared ESPR data and materials from its template
- **Admin** (`/admin`): Manage templates (product lines with ESPR data) and register individual units (assign NFC tags)

## Technical Details

- The `product_units` table uses UUID primary keys (auto-generated) so each unit has a globally unique ID suitable for NFC encoding
- `tag_id` on `product_units` has a unique constraint — no two physical items can share an NFC tag
- The passport page will attempt lookup by `id` first, then fall back to `tag_id` — supporting both UUID-based URLs and human-readable NFC tag codes
- Existing sample data (`dignitas-001`, `dignitas-002`) will become templates, with one sample unit created for each

