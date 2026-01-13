# VSRL Website — Final Design System
## Minimal Luxury Streetwear Aesthetic

---

## 🎨 Design Philosophy

**Inspiration:** Fear of God × Aimé Leon Dore
**Approach:** Let the products speak for themselves
**Style:** Simple, elegant, premium streetwear

---

## Color Palette (Neutral)

### Background
- **Primary:** `#FFFFFF` — Pure white
- **Secondary:** `#F7F7F7` — Soft gray
- **Tertiary:** `#EFEFEF` — Light gray (product backgrounds)

### Text
- **Primary:** `#000000` — Black
- **Secondary:** `#6B6B6B` — Medium gray
- **Muted:** `#9B9B9B` — Light gray

### Borders
- **Light:** `#E0E0E0` — Subtle dividers
- **Divider:** `#EBEBEB` — Section breaks

### Accent
- **Default:** `#000000` — Black (no color accents)
- **Hover:** `#2B2B2B` — Dark gray

---

## Typography

### Font Family
- **Display & Body:** Inter (single font, all weights)
- **Weights:** 300 (light), 400 (normal), 500 (medium), 600 (semibold), 700 (bold)

### Font Sizes (Reduced & Refined)
```css
Display:  clamp(2rem, 5vw, 4rem)    // Hero titles
H1:       clamp(1.75rem, 3.5vw, 2.5rem)  // Page headers
H2:       clamp(1.25rem, 2vw, 1.75rem)   // Section titles
H3:       clamp(1rem, 1.5vw, 1.25rem)    // Subsections
Body:     0.875rem (14px)           // All body text
Small:    0.75rem (12px)            // Metadata
Micro:    0.625rem (10px)           // Labels
```

### Letter Spacing
- **Tightest:** `-0.02em` — Large headlines
- **Tight:** `-0.01em` — Headers
- **Normal:** `0` — Body text
- **Wide:** `0.01em` — Small text
- **Wider:** `0.02em` — Uppercase labels
- **Widest:** `0.05em` — Micro text

### Line Heights
- **Tighter:** `1.05` — Display text
- **Tight:** `1.2` — Headlines
- **Snug:** `1.35` — Subheads
- **Normal:** `1.5` — Body
- **Relaxed:** `1.65` — Paragraphs
- **Loose:** `1.8` — Featured copy

### Font Weights Usage
- **Light (300):** Hero text, section headers, body paragraphs
- **Normal (400):** Navigation, labels, product names
- **Medium (500):** CTAs, emphasized text (minimal use)

---

## Component Styling

### Header
- Fixed, minimal height (80px)
- Subtle backdrop blur
- Logo: Uppercase, medium weight, wider tracking
- Nav: Uppercase, light weight, minimal
- Cart: Simple text counter

### Hero
- Full viewport height
- Neutral gray background
- Light font weight
- Minimal copy
- Simple border button (no background)

### Product Cards
- Neutral gray background placeholders
- No images, just "PRODUCT" text
- Minimal badges (border, no background fill)
- Small, light typography
- Subtle hover lift

### Buttons
- Border-only style (no solid background)
- Uppercase, wide tracking
- Light weight font
- Hover: Fill with black, white text
- No rounded corners

### Section Headers
- Light font weight (300)
- Wider tracking
- Minimal hierarchy
- Centered layout

### Footer
- Simple border-top separator
- Light typography
- Minimal link structure
- No background color

---

## Layout & Spacing

### Grid
- Clean, even spacing
- Generous whitespace
- Products: 2-col mobile, 4-col desktop
- Centered content with max-width containers

### Spacing Scale
- Reduced from previous version
- Focus on breathing room
- Consistent vertical rhythm

### Borders
- Minimal, light gray (`#E0E0E0`)
- Used sparingly for separation
- Never decorative

---

## Animation Approach

### Scroll Animations
- Subtle, refined
- 0.8s duration (slower, more elegant)
- 40px Y offset for reveals
- Earlier viewport triggers (-50px)
- Smooth easing curves

### Hover States
- Minimal movement (4px lift max)
- Color changes only
- Scale effects: 1.05x max
- Fast transitions (200-300ms)

### Page Transitions
- Simple fade
- No dramatic effects
- Consistent timing

---

## User Experience

### Navigation
- Minimal, intuitive
- Text-only (no icons except cart)
- Hover states: color change only
- Mobile: Full-screen overlay with large text

### Product Browsing
- Clean grid
- Filters: Text tabs, no pills
- Minimal product info
- Focus on visuals (even if placeholders)

### Conversion
- Simple border buttons
- Clear, direct copy
- Minimal friction
- No aggressive CTAs

---

## Content Strategy

### Copy Tone
- Concise
- Confident
- Not overly promotional
- Let products speak

### Hierarchy
- Clear, minimal levels
- Typography does the work
- No decorative elements
- Whitespace creates emphasis

---

## Comparison to References

### Fear of God
- ✅ Minimal navigation
- ✅ Neutral colors
- ✅ Product-focused
- ✅ Clean typography
- ✅ Premium feel

### Aimé Leon Dore
- ✅ Refined aesthetic
- ✅ Simple filters
- ✅ Elegant layout
- ✅ Subtle animations
- ✅ Focused content

---

## Implementation Notes

### Colors Changed
- Black → White backgrounds
- White → Black text
- Red accent → Removed (black only)
- Gradients → Solid neutrals

### Typography Changed
- Bold/Black → Light/Normal weights
- Tight tracking → Normal/Wide tracking
- Uppercase everywhere → Selective uppercase
- Large sizes → Smaller, refined sizes

### Layout Changed
- Decorative gradients → Removed
- Rounded corners → Removed
- Background fills → Border-only
- Complex CTAs → Simple borders

### Animation Changed
- Fast, aggressive → Slow, refined
- Multiple effects → Minimal, subtle
- Parallax heavy → Light parallax
- Stagger quick → Stagger elegant

---

## Key Differentiators

1. **No color accents** — Pure black/white/gray
2. **No solid button backgrounds** — Border-only
3. **Light font weights** — 300-400 primarily
4. **Smaller typography** — More refined scale
5. **Maximum whitespace** — Products breathe
6. **Minimal decorative elements** — Function over form
7. **Elegant animations** — Slow, subtle
8. **Product-first** — Content is king

---

## Ready to Launch

The site now embodies the minimalist luxury aesthetic of Fear of God and Aimé Leon Dore:
- Simple
- Elegant
- Neutral
- Product-focused
- Streetwear premium

**Run:** `npm run dev`
**Build:** `npm run build`

---

**Built for those who appreciate restraint.** ⚪⚫
