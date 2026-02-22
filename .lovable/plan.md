

# Copy Audit: Concise, Scannable Rewrites

Every change follows one rule: **if someone skims it in 3 seconds, do they get the point?**

---

## 1. Manufacturers Page (`src/pages/Manufacturers.tsx`)

### Hero Subtitle (line 231-234)
**Before:** "Elevate your products with NFC-powered authentication, EU ESPR compliance, and the prestige of the Dignitas seal. We bring dignity to every product we touch."
**After:** "NFC authentication. EU ESPR compliance. The Dignitas seal. One partnership covers all three."

### Process Steps (lines 37-62) — all 4 descriptions are too long

| Step | Before (word count) | After |
|------|---------------------|-------|
| Supply Samples | 43 words | "Provide samples at the price you want to validate. We invest that cost into ESPR compliance — not into buying inventory." |
| ESPR Validation | 36 words | "We work with your production, quality, and sustainability teams to document durability, repairability, energy efficiency, and recyclability. We absorb this cost." |
| NFC + DPP | 33 words | "Each sample gets an NFC tag linked to a Digital Product Passport — your brand story, compliance data, and marketing in one scannable page." |
| Dual-Channel Sales | 40 words | "Samples sell internationally online and locally at our Sialkot store — a premium destination for authentic Pakistani goods. You set the price; we prove the uplift." |

### Benefits (lines 64-89) — tighten each description

| Benefit | After |
|---------|-------|
| Zero Inventory Risk | "You supply samples at your price. We spend the equivalent on ESPR validation — not on stock." |
| EU-Ready Compliance | "Verified ESPR data from your own departments. Market-ready before mandates hit." |
| Two Sales Channels | "International online sales plus a premium Sialkot storefront for authentic Pakistani products." |
| Validated Price Point | "Real sales data at the price you set. Measure the premium the Dignitas seal delivers." |

### NFC Explainer paragraph (lines 330-335)
**Before:** 62 words explaining the NFC tap flow.
**After:** "Each product has an NFC tag. Hold your phone near it — a notification appears. One tap opens a Digital Product Passport: authenticity, brand story, and ESPR data."

### Trust Section (lines 441-465) — 3 dense paragraphs saying overlapping things

Condense to 2 shorter paragraphs:
- Para 1: "Dignitas — Latin for 'dignity' and 'high social standing.' We invest in your compliance, not your inventory."
- Para 2: "We work directly with your production, quality, and sustainability teams to produce verified ESPR data. Your samples sell internationally online and at a premium in our Sialkot store. You set the price; we prove the uplift."

### ESPR Regulatory Section (lines 495-531)

**"The Regulatory Shift" paragraph** (line 499): Cut from 60 words to ~35:
"The EU's Ecodesign for Sustainable Products Regulation (ESPR) replaces the old Ecodesign Directive and now covers virtually all physical goods sold in the EU — with strict baselines for manufacturing, tracking, and recycling."

**DPP paragraph** (line 527): Cut from 65 words to ~35:
"The DPP is a mandatory digital record for every product — accessible via an NFC tag or QR code. It provides verified data on materials, hazardous substances, supply chain, and end-of-life handling. No compliant DPP means no EU market access."

### Timeline milestone descriptions (lines 542-567)
Trim each to 1-2 sentences max. Examples:
- **2026:** "Ban on destroying unsold textiles and footwear for large enterprises. First disclosure reports required."
- **2027:** "DPP requirements hit textiles and garments. Mandatory disclosure of composition, recyclability, and supply chain."
- **2028:** "Furniture and aluminum products added."
- **2029:** "Mattresses and electronics face durability, recyclability, and recycled content rules."
- **2030:** "Destruction ban extends to medium enterprises. Full DPP rollout across all product categories."

---

## 2. Pakistan Page (`src/pages/Pakistan.tsx`)

### Brands Village section — duplicate paragraph (lines 240-247)
Lines 240 and 244 say the same thing. Remove the first short one (line 240) and keep only the detailed version, trimmed:
"Our first storefront opens at Brands Village, Sialkot — the heartland of Pakistan's manufacturing. Authenticated products, crafted with dignitas. Be among the first to own one with your name inscribed."

### Feature card descriptions (lines 189-199)
Tighten each:
- **Personalized Authentication:** "Your name, permanently inscribed on the NFC-authenticated Digital Product Passport. It stays with the product forever."
- **Digital Product Passport:** "Tap the NFC tag to verify authenticity, see supply chain data, and confirm the first owner."
- **Made in Sialkot:** "World-class Sialkot craftsmanship — now with digital proof of origin and ownership."

### Waitlist redundancy (lines 324-327)
Two lines saying similar things. Merge into one:
"Register for priority access when Brands Village opens. Early registrants get first-owner personalization."

---

## 3. Product Passport Page (`src/pages/ProductPassport.tsx`)

### Footer copy (line ~312-313)
Already concise. No changes needed.

---

## 4. Store Page (`src/pages/Store.tsx`)

### Already clean. No changes needed.

---

## 5. ShopProduct Page (`src/pages/ShopProduct.tsx`)

### Trust badge (lines 119-123)
**Before:** "Your purchase is NFC-authenticated with a unique passport you can access by tapping the tag on your product."
**After:** "NFC-authenticated. Tap the tag on your product to view its Digital Product Passport."

---

## Summary

| Page | Changes |
|------|---------|
| Manufacturers | 10 copy blocks trimmed (hero, process, benefits, NFC, trust, ESPR, timeline) |
| Pakistan | 3 blocks (Brands Village duplicate, feature cards, waitlist redundancy) |
| ShopProduct | 1 block (trust badge) |
| Store | None |
| ProductPassport | None |

Total estimated word reduction: ~40% across affected sections. Every block becomes scannable in under 5 seconds.
