

# Dignitas — "Made with Dignitas" Platform

## Brand Identity & Design System
- **Dark & gold luxury theme** throughout — deep black/charcoal backgrounds with gold (#C5A140 range) accents, elegant serif typography for headings
- Dignitas logo (uploaded) used across all pages
- Subtle gold gradient effects, clean whitespace, premium feel inspired by luxury fashion houses

---

## Phase 1: Manufacturer Portal (Priority)

### Landing Page for Manufacturers (`/manufacturers`)
- Hero section with bold headline: *"Partner with Dignitas"* or *"Made with Dignitas"*
- Clear value proposition explaining the partnership model:
  1. **Supply Samples** — Manufacturer provides products to Dignitas's in-person store
  2. **NFC Authentication** — Dignitas applies NFC tags linking to a Digital Product Passport landing page
  3. **ESPR Compliance** — Dignitas validates the manufacturer's process and creates marketing material covering durability, repairability, energy efficiency, recyclability (per EU Ecodesign for Sustainable Products Regulation, effective July 2024)
  4. **Sell & Observe** — Products sold in-store and online; manufacturer monitors price uplift from NFC authentication
- Section explaining how NFC authentication works for end consumers (hover iPhone near tag → notification → product passport page)
- Benefits section: trust, compliance, price uplift, premium positioning

### Manufacturer Intake Form
- Simple form: Name, Company Name, Product Category, Email, Phone/WhatsApp
- Optional message field
- On submission: confirmation message + direct WhatsApp link to +92 309 161 7191
- WhatsApp contact prominently displayed throughout the page

### About / Trust Section
- What "Made with Dignitas" means — high social standing, dignity and grace in production
- EU ESPR compliance explanation — Digital Product Passport requirements
- Dignitas's validation process overview

---

## Phase 2: Main Storefront (Shopify-Powered)

### Homepage
- Cinematic hero with brand story — *"Products Made with Dignitas"*
- Featured/curated product showcase
- "What is Dignitas?" explainer section
- How authentication works (NFC tap demo visual)
- Trust badges and ESPR compliance messaging

### Product Catalog & Shopping
- Shopify-powered product listings with mixed categories
- Product cards with "Authenticated" badge
- Shopping cart and Shopify checkout integration
- Category filtering

### About Page
- Brand story, mission, and the meaning of "Dignitas"
- ESPR compliance deep-dive
- The authentication process explained

---

## Phase 3: NFC Product Passport Pages

### Dynamic Product Landing Pages (`/product/:id`)
- Each page is a unique Digital Product Passport for a specific product
- **Authentication verification** — confirms the product is genuine and authenticated by Dignitas
- **ESPR compliance data** — durability, repairability, energy efficiency, recyclability scores/info
- **Brand story** — manufacturer origin, production process, brand narrative
- **Materials & sustainability info**
- Clean, mobile-first design (since users will open these on their phones via NFC tap)

---

## Technical Approach
- **Supabase backend** (Lovable Cloud) for manufacturer intake forms and NFC product passport data storage
- **Shopify integration** for the e-commerce storefront and product catalog
- Custom domains/subdomains can be connected later for separating the manufacturer portal and NFC pages
- All pages responsive and mobile-optimized, especially the NFC product pages

