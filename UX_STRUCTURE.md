# VSRL UX STRUCTURE
## Conversion-Optimized User Flows

---

## HOMEPAGE STRUCTURE

### Long-Scroll Cinematic Experience

```
┌─────────────────────────────────────────┐
│  1. HERO SECTION (100vh)                │
│  → Full-screen athlete + gear          │
│  → Headline: "FORGED IN THE GYM"       │
│  → Subhead: "VSRL SS26 DROPS 01.20"    │
│  → CTA: "Join Waitlist"                │
│  → Scroll indicator                     │
└─────────────────────────────────────────┘
│  2. MANIFESTO STRIP (20vh)              │
│  → Scrolling text: V·S·R·L values      │
│  → Parallax motion                      │
└─────────────────────────────────────────┘
│  3. FEATURED PRODUCTS (60vh)            │
│  → Horizontal scroll cards              │
│  → Focus: Shorts/Joggers                │
│  → Hover: Product name + Quick Add     │
└─────────────────────────────────────────┘
│  4. ATHLETE SPOTLIGHT (100vh)           │
│  → Full-bleed image                     │
│  → Name + discipline overlay            │
│  → "Their Story" CTA                    │
└─────────────────────────────────────────┘
│  5. DROPS WAITLIST CTA (50vh)           │
│  → Large headline: "Never Miss a Drop"  │
│  → Phone input + SMS opt-in             │
│  → "Get Early Access" submit            │
└─────────────────────────────────────────┘
│  6. PRODUCT GRID (variable)             │
│  → Latest collection                    │
│  → 2-col mobile / 4-col desktop         │
│  → Filter by category                   │
└─────────────────────────────────────────┘
│  7. BRAND STORY (40vh)                  │
│  → "Vision. Strength. Respect. Loyalty."│
│  → Link to About                        │
└─────────────────────────────────────────┘
│  8. FOOTER (30vh)                       │
│  → Links, social, newsletter            │
└─────────────────────────────────────────┘
```

---

## NAVIGATION SYSTEM

### Desktop Header (Fixed, Light BG)
```
┌─────────────────────────────────────────┐
│ [VSRL Logo]    Shop  Drops  Athletes    │
│                              [Cart (2)]  │
└─────────────────────────────────────────┘
```

### Mobile Header (Fixed)
```
┌─────────────────────────────────────────┐
│ [☰]         VSRL              [Cart]    │
└─────────────────────────────────────────┘
```

### Full-Screen Menu Overlay
```
┌─────────────────────────────────────────┐
│                               [×]        │
│                                          │
│            SHOP                          │
│              Shorts                      │
│              Joggers                     │
│              Tops                        │
│              Accessories                 │
│                                          │
│            DROPS                         │
│            ATHLETES                      │
│            ABOUT                         │
│                                          │
│    ───────────────────────────           │
│                                          │
│    Instagram  Twitter  Contact          │
└─────────────────────────────────────────┘
```

---

## COLLECTION PAGE FLOW

### Layout: `/collections/shorts`

```
┌─────────────────────────────────────────┐
│  COLLECTION HEADER                      │
│  → Large title: "TRAINING SHORTS"       │
│  → Filter bar: All / In Stock / Drops   │
└─────────────────────────────────────────┘
│  PRODUCT GRID (Masonry / Equal Heights) │
│  ┌───────┐ ┌───────┐ ┌───────┐         │
│  │ IMG   │ │ IMG   │ │ IMG   │         │
│  │       │ │       │ │       │         │
│  │ Name  │ │ Name  │ │ Name  │         │
│  │ $XX   │ │ SOLD  │ │ $XX   │         │
│  └───────┘ └───────┘ └───────┘         │
│  [Load More]                            │
└─────────────────────────────────────────┘
```

**Interaction:**
- Hover: Scale image 1.05x, show "Quick Add"
- Click: Go to PDP
- Sold out: Grayscale + badge
- Coming soon: "Notify Me" badge

---

## PRODUCT PAGE FLOW

### Layout: `/products/{slug}`

```
┌─────────────────────────────────────────┐
│  ┌───────────┐   PRODUCT INFO           │
│  │           │                           │
│  │   IMAGE   │   NAME: Apex Training... │
│  │  GALLERY  │   PRICE: $48             │
│  │           │                           │
│  │  [Thumb]  │   SIZE: [S][M][L][XL]    │
│  │  [Thumb]  │                           │
│  └───────────┘   QTY: [- 1 +]           │
│                                          │
│                   [Add to Cart]          │
│                   or                     │
│                   [Join Waitlist]        │
│                                          │
│  DETAILS                                 │
│  → Fabric: 92% Poly / 8% Span...        │
│  → Fit: Athletic, true to size          │
│  → Care: Machine wash cold              │
│                                          │
│  SIZING GUIDE [Toggle]                   │
│                                          │
│  SHIPPING & RETURNS [Toggle]             │
└─────────────────────────────────────────┘
│  RECOMMENDED PRODUCTS                    │
│  ┌───────┐ ┌───────┐ ┌───────┐         │
└─────────────────────────────────────────┘
```

**CTA Logic:**
- **In Stock** → "Add to Cart" (primary)
- **Sold Out** → "Notify When Restocked" (secondary)
- **Dropping Soon** → "Join Waitlist" + countdown

---

## ATHLETE SPOTLIGHT PAGE

### Layout: `/athletes/{name}`

```
┌─────────────────────────────────────────┐
│  HERO IMAGE (Full-bleed)                │
│  → Athlete in action                    │
│  → Name overlay at bottom               │
└─────────────────────────────────────────┘
│  BIO SECTION                             │
│  → Discipline: Powerlifting              │
│  → Location: Los Angeles, CA             │
│  → Quote: "Every rep is a choice..."     │
└─────────────────────────────────────────┘
│  GEAR SECTION                            │
│  → "What [Name] Trains In"               │
│  → Product cards (2-3 items)             │
└─────────────────────────────────────────┘
│  GALLERY                                 │
│  → Lifestyle images                      │
│  → Training shots                        │
└─────────────────────────────────────────┘
│  MORE ATHLETES                           │
│  → 3 related spotlight cards             │
└─────────────────────────────────────────┘
```

---

## DROPS PAGE

### Layout: `/drops`

```
┌─────────────────────────────────────────┐
│  PAGE HEADER                             │
│  → "UPCOMING DROPS"                      │
│  → Tagline: "Limited. Intentional."     │
└─────────────────────────────────────────┘
│  NEXT DROP (Featured)                    │
│  ┌─────────────────────────────────┐    │
│  │  IMAGE                          │    │
│  │  SS26 COLLECTION                │    │
│  │  Drops 01.20.26 at 12PM PST     │    │
│  │  [COUNTDOWN: 7d 14h 32m]        │    │
│  │  [Join Waitlist for Early Access] │  │
│  └─────────────────────────────────┘    │
└─────────────────────────────────────────┘
│  PAST DROPS (Archive Grid)               │
│  → Grid of sold-out collections          │
│  → "Sold Out" badges                     │
└─────────────────────────────────────────┘
│  WAITLIST CTA (Sticky Footer on Mobile)  │
│  → "Never Miss a Drop"                   │
│  → Phone input                           │
└─────────────────────────────────────────┘
```

---

## CART & CHECKOUT FLOW

### Cart Drawer (Slide from Right)
```
┌─────────────────────────────────────────┐
│  YOUR CART                    [×]       │
│  ───────────────────────────────────    │
│  ┌───┐ Apex Shorts               $48   │
│  │IMG│ Size: M  Qty: [1]  [Remove]     │
│  └───┘                                  │
│  ┌───┐ Training Tee             $32    │
│  │IMG│ Size: L  Qty: [1]  [Remove]     │
│  └───┘                                  │
│  ───────────────────────────────────    │
│  Subtotal:                       $80    │
│  Shipping:                Calculated    │
│  ───────────────────────────────────    │
│  Total:                          $80    │
│                                          │
│  [Checkout]                             │
│  or [Continue Shopping]                 │
└─────────────────────────────────────────┘
```

---

## WAITLIST CTA VARIATIONS

### Inline Section (Homepage, Drops)
```
┌─────────────────────────────────────────┐
│                                          │
│       NEVER MISS A DROP                  │
│                                          │
│  Get SMS alerts for new releases,        │
│  restocks, and exclusive early access.   │
│                                          │
│  [Phone Number Input]  [Join Waitlist]   │
│                                          │
│  By submitting, you agree to SMS updates │
└─────────────────────────────────────────┘
```

### Sticky Footer (Mobile, Product Pages)
```
┌─────────────────────────────────────────┐
│ [Join Waitlist] Get notified when back  │
└─────────────────────────────────────────┘
```

### Modal (Triggered on Exit Intent or Scroll)
```
┌─────────────────────────────────────────┐
│                               [×]        │
│  DON'T MISS THE NEXT DROP                │
│                                          │
│  SS26 drops 01.20. Be first in line.    │
│                                          │
│  [Email or Phone Input]                  │
│  [Get Early Access]                      │
└─────────────────────────────────────────┘
```

---

## MOBILE-FIRST CONSIDERATIONS

### Key Adaptations:
1. **Hero**: 100vh mobile, large type remains impactful
2. **Product Grid**: 2-col mobile, no hover states (tap for quick add)
3. **Athlete Spotlight**: Vertical scroll, not horizontal
4. **Waitlist CTA**: Sticky footer for persistent conversion
5. **Navigation**: Full-screen overlay, finger-friendly tap targets (min 44px)
6. **Typography**: Scale adjusts via clamp() for readability

### Performance:
- Images: Next-gen formats (WebP/AVIF)
- Lazy load below fold
- Preload hero image
- No layout shift (aspect ratio boxes)
- Target: LCP < 2.5s, FID < 100ms, CLS < 0.1

---

## CONVERSION TOUCHPOINTS

### Primary: Drops Waitlist SMS Capture
**Locations:**
1. Homepage Hero CTA
2. Homepage dedicated section (scroll position ~40%)
3. Drops page (featured)
4. Product pages (if sold out or dropping soon)
5. Exit intent modal (desktop)
6. Sticky footer (mobile)

### Secondary: Add to Cart
**Locations:**
1. Product pages (primary CTA)
2. Quick Add (collection grid hover)
3. Athlete spotlight gear section
4. Recommended products

### Tertiary: Account Signup
**Incentive:**
- Early access to drops
- Order tracking
- Faster checkout

---

## USER JOURNEY MAP

### First-Time Visitor → Waitlist Subscriber

```
Entry (Organic/Social)
    ↓
Homepage Hero (Impact)
    ↓
Scroll (Explore Featured Products)
    ↓
See "Sold Out" Badge (Creates Urgency)
    ↓
Athlete Spotlight (Build Emotional Connection)
    ↓
Waitlist CTA (Clear Value: Early Access)
    ↓
Submit Phone (Low Friction: 1 Field)
    ↓
Confirmation (Set Expectation: Drop Date)
    ↓
[SMS Sent on Drop Day]
    ↓
Conversion: Purchase
```

### Returning Visitor → Purchase

```
Entry (Direct or SMS Link)
    ↓
Navigate to Shorts Collection
    ↓
Filter: In Stock
    ↓
Click Product
    ↓
View Details, Select Size
    ↓
Add to Cart
    ↓
Checkout (Saved Info if Account)
    ↓
Confirmation & Tracking
```

---

## COPYWRITING STRATEGY

### Headlines (Minimal, Impact)
- "FORGED IN THE GYM"
- "NEVER MISS A DROP"
- "BUILT DIFFERENT"
- "TRAIN HARD. LOOK SHARP."

### CTAs (Direct, Action-Oriented)
- "Join Waitlist" (primary)
- "Add to Cart"
- "Get Early Access"
- "Notify Me"
- "Shop Now"
- "Claim Yours"

### Product Descriptions (Functional, Not Flowery)
- "Apex Training Shorts. 4-way stretch. Won't ride up. Built for high-volume leg days."
- "Precision-cut joggers. Tapered fit. Reinforced seams. From gym to street."

### Microcopy (Reduce Friction)
- "Free shipping over $75"
- "Ships same-day if ordered by 2PM PST"
- "60-day returns, no questions"
- "Limited edition—once sold out, it's gone"

---

## ACCESSIBILITY & USABILITY

### Focus States
- Visible outline on all interactive elements
- Skip to main content link
- Keyboard-navigable cart and menu

### Forms
- Large tap targets (min 44x44px)
- Error states with clear messaging
- Autofocus on modal open
- Phone input with country code dropdown

### Readability
- Body text: 16-18px minimum
- High contrast: Black on White (21:1)
- CTA buttons: 4.5:1 contrast minimum
- Line length: Max 70 characters

---

## ANALYTICS & OPTIMIZATION

### Key Metrics to Track
1. **Waitlist Conversion Rate** (goal: 15%+)
2. **Add to Cart Rate** (goal: 8%+)
3. **Bounce Rate** (goal: <50%)
4. **Avg. Session Duration** (goal: 2min+)
5. **Mobile vs Desktop Conversion** (optimize lower performer)

### A/B Test Opportunities
- Hero CTA copy ("Join Waitlist" vs "Get Early Access")
- Waitlist placement (hero vs scroll position)
- Product grid layout (2-col vs 3-col mobile)
- Athlete spotlight frequency (1 per page vs multiple)

---

## TECHNICAL REQUIREMENTS

### CMS Integration
- Shopify (recommended for eCommerce)
- Product schema: Name, Price, Sizes, Inventory, Images, Description
- Collection schema: Name, Featured Products, SEO Meta
- Athlete schema: Name, Bio, Discipline, Gear (product relations), Images

### Waitlist System
- **Option 1**: Klaviyo SMS (recommended, integrates with Shopify)
- **Option 2**: Custom API + Twilio
- Capture: Phone, Opt-in Timestamp, Source (hero/drops/exit)
- Automation: Send SMS on drop day at 11:50AM PST

### Performance
- Next.js with Static Generation (SSG) for collection pages
- Incremental Static Regeneration (ISR) for product updates
- Edge caching via Vercel/Cloudflare
- Image optimization: next/image with WebP

---

## SITEMAP

```
/                          (Homepage)
/collections/shorts        (Shorts Collection)
/collections/joggers       (Joggers Collection)
/collections/tops          (Tops Collection)
/collections/accessories   (Accessories Collection)
/products/{slug}           (Product Detail)
/athletes                  (Athlete Directory)
/athletes/{name}           (Athlete Spotlight)
/drops                     (Upcoming Drops)
/about                     (Brand Story)
/faq                       (Help & FAQ)
/contact                   (Contact Form)
/cart                      (Cart Page, if not drawer)
/account                   (Customer Account)
/account/orders            (Order History)
```

---

## IMPLEMENTATION PRIORITY

### Phase 1: Core Experience
1. ✓ Brand system locked
2. → Homepage structure (hero, waitlist, featured products)
3. → Product listing page (collections)
4. → Product detail page
5. → Navigation + Cart

### Phase 2: Enhanced Features
6. → Athlete spotlight pages
7. → Drops page with countdown
8. → Waitlist modal & sticky footer

### Phase 3: Optimization
9. → Advanced animations (parallax, stagger, scroll-triggered)
10. → A/B testing infrastructure
11. → Analytics tracking
12. → Performance audits

---

**Next Step**: Build UI Kit (design tokens, component library)
