

# Hero Background Carousel + Mobile Polish

## What Changes

### 1. Hero Background Image Carousel (Store.tsx)

Replace the plain radial gradient hero with a full-bleed background image carousel that auto-advances. The text overlay stays on top.

**Implementation:**
- Use Embla Carousel (already installed via `embla-carousel-react`) to create an auto-playing background slideshow
- Use 4-5 high-quality lifestyle/fashion images from Unsplash (stylish people, luxury lifestyle -- NOT product shots)
- Images will be absolute-positioned behind the hero text with a dark overlay for readability
- Auto-advances every 4-5 seconds with a smooth crossfade/slide transition
- Small dot indicators at the bottom of the hero to show current slide
- On mobile, the hero height adjusts to `min-h-[70vh]` to make the imagery more impactful above the fold

**Image examples (Unsplash, royalty-free):**
- Stylish person in luxury setting
- Close-up of someone wearing a watch/accessory
- Fashion-forward street style
- Elegant lifestyle moment

### 2. Mobile Navigation Tweaks (Store.tsx)

- Reduce nav height on mobile from `h-20` to `h-16` to save screen real estate
- Make the logo smaller on mobile (`h-10` instead of `h-12`)
- Reduce "For Manufacturers" text size on small screens or hide it behind a menu icon on very small screens

### 3. Mobile Product Card Tweaks (Store.tsx)

- The product grid already collapses to single-column on mobile, which is good
- Reduce padding on mobile cards from `p-6` to `p-4` for tighter layout

### 4. Mobile Product Detail Page (ShopProduct.tsx)

- The layout already stacks vertically on mobile (image on top, details below), which works well
- Reduce top padding slightly so the product image appears sooner after the nav
- Make "Back to store" link more tappable on mobile

## Technical Details

### Store.tsx Changes
- Import `useCallback`, `useRef` from React and Embla autoplay plugin concepts (manual `setInterval`)
- Add a `HERO_IMAGES` array with 4-5 Unsplash URLs (landscape, high-res lifestyle photos)
- Replace the hero `section` background: add an Embla carousel container behind the text, absolutely positioned
- Add a dark overlay (`bg-black/50`) between images and text for contrast
- Add dot indicators below the hero text
- Use `useEffect` with `setInterval` for auto-advance every 5 seconds
- Mobile-responsive: `min-h-[60vh] md:min-h-[70vh]`

### ShopProduct.tsx Changes
- Minor padding/spacing adjustments for mobile using responsive Tailwind classes
- `pt-24` instead of `pt-28` on mobile for the main content

### No new dependencies needed
Embla Carousel is already installed. Framer Motion is already available for any transition effects.
