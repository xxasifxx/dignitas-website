

# Add Product Template Creation Form to Admin Dashboard

## Problem
The admin dashboard has no way to create new product templates. You can only view and delete existing ones. The backend (edge function) already supports creating templates via POST, so we just need a UI form.

## Solution
Add a "Create New Template" form above the templates table, similar to the existing "Register New Unit" form. It will collect all required fields and POST them to the edge function.

## Form Fields

**Required fields:**
- ID (text slug, e.g. "dignitas-003")
- Name (e.g. "Signature Tote")
- Brand (e.g. "Dignitas")
- Category (e.g. "Bags")
- SKU (e.g. "DIG-TOTE-001")
- Origin (e.g. "Italy")
- Hero Image URL
- Brand Story (textarea)

**ESPR Scores (0-100, default 0):**
- Overall, Durability, Repairability, Energy Efficiency, Recyclability

**Optional:**
- Shopify Product ID
- Brand Values (comma-separated)
- Materials (JSON, can default to empty array)
- Detail text for each ESPR dimension

## Technical Details

### AdminDashboard.tsx changes:
1. Add state variables for all new template form fields
2. Add a `createTemplate` function that POSTs to the existing `admin-data?table=product_templates` endpoint
3. Add a collapsible "Create New Template" card in the Templates sub-tab with the form
4. On success, prepend the new template to the local state

### No backend changes needed
The edge function already handles `POST` to `product_templates` using `upsert`, so it will accept a full template object.

### No database changes needed
The `product_templates` table schema already has all the columns we need.

