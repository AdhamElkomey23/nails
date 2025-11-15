# Missy Nail & Spa - Luxury Website Design Guidelines

## Design Approach
**Reference-Based: Premium Hospitality & Luxury Beauty**
Drawing inspiration from high-end hotel, spa, and luxury service websites (Amanresorts, Four Seasons, premium beauty brands). Focus on sophistication, elegance, and conversion optimization.

## Typography System
- **Primary Font**: Cormorant Garamond (serif) for headlines - elegant, luxury feel
- **Secondary Font**: Montserrat (sans-serif) for body text - clean, modern readability
- **Hierarchy**:
  - Hero headline: text-6xl md:text-7xl lg:text-8xl, font-light
  - Section titles: text-4xl md:text-5xl, font-light
  - Service names: text-2xl md:text-3xl, font-normal
  - Body text: text-base md:text-lg, font-light tracking-wide
  - Small details/pricing: text-sm uppercase tracking-widest

## Layout System
**Spacing Primitives**: Tailwind units of 4, 8, 12, 16, 24
- Section padding: py-16 md:py-24 lg:py-32
- Component spacing: space-y-8 to space-y-16
- Container: max-w-7xl mx-auto px-4 md:px-8

## Page Structure (7 Core Sections)

### 1. Hero Section (100vh)
Full-viewport luxury introduction with large background image
- Centered content overlay with blurred-background button
- Headline + subheadline + primary CTA ("Book Your Experience")
- Scroll indicator at bottom

### 2. Services Showcase (Multi-Column Grid)
Grid layout: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- 6-9 service cards with:
  - Service image (elegant nail art/spa photography)
  - Service name
  - Brief description (2-3 lines)
  - Duration and pricing
  - "Book Now" CTA per card
- Stagger card heights for visual interest

### 3. Signature Experiences
Feature 2-3 premium packages in 2-column layout (md:grid-cols-2)
- Larger cards with detailed descriptions
- Bundled service offerings
- Premium pricing display
- Elevated imagery

### 4. Booking Section
Prominent, dedicated booking area with:
- Date picker (calendar interface)
- Service selection dropdown/multi-select
- Time slot selection (grid of available times)
- Client information form fields
- Confirmation button
- Single-column on mobile, 2-column form layout on desktop

### 5. Gallery/Portfolio
Masonry-style grid showcasing nail art and salon ambiance
- 8-12 curated images
- Mix of close-up nail art and wide salon shots
- Grid: grid-cols-2 md:grid-cols-3 lg:grid-cols-4
- Hover effects for engagement

### 6. Testimonials
3-column grid (lg:grid-cols-3, md:grid-cols-2)
- 6 client reviews with:
  - Client name
  - Star rating
  - Brief testimonial (3-4 lines)
  - Treatment received

### 7. Contact/Location
2-column split (md:grid-cols-2):
- Left: Contact form (name, email, phone, message)
- Right: Business details (address, hours, phone, email, social links)

## Component Library

### Navigation
Transparent header with backdrop blur on scroll
- Logo left, navigation center, "Book Now" CTA right
- Sticky positioning

### Buttons
- Primary: Generous padding (px-8 py-4), uppercase tracking, subtle scale on hover
- Blurred background when over images (backdrop-blur-md bg-white/20)
- Secondary: Outlined variant with matching style

### Cards
- Soft shadow: shadow-lg
- Rounded corners: rounded-lg
- Padding: p-6 md:p-8
- Subtle border treatment

### Forms
- Large input fields: px-6 py-4
- Generous spacing between fields: space-y-6
- Labels: text-sm uppercase tracking-wide
- Focus states with subtle underline emphasis

## Images

### Required Images:
1. **Hero**: Full-width luxury spa/salon interior - soft lighting, elegant space, serene atmosphere (1920x1080)
2. **Service Cards** (6-9 images): Close-up professional nail art photos - gel nails, french tips, nail art designs, manicures, pedicures (600x800 portrait)
3. **Signature Experience Cards** (2-3 images): Styled spa treatment scenes - hands in spa bath, luxury massage setup (800x600)
4. **Gallery** (8-12 images): Mix of detailed nail art and salon ambiance shots (400x500 varied sizes)
5. **Background Accents**: Subtle texture overlays for sections (optional soft marble/silk textures)

All images should convey luxury, cleanliness, and sophistication. Use soft, natural lighting with professional photography aesthetic.

## Animations
Minimal, tasteful motion:
- Gentle fade-in on scroll for sections
- Smooth hover scale on cards (scale-105)
- Soft transitions on all interactive elements (transition-all duration-300)
**Avoid**: Excessive parallax, complex scroll-triggered animations

## Accessibility
- Minimum contrast ratios maintained throughout
- Form labels properly associated
- Focus indicators on all interactive elements
- Semantic HTML structure
- Alt text for all imagery