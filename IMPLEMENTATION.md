# VSRL WEBSITE IMPLEMENTATION GUIDE

## Overview

Complete Next.js 14 + TypeScript + Tailwind + Framer Motion implementation of the VSRL gym streetwear brand redesign.

---

## Tech Stack

### Core Framework
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first styling

### Animation & Motion
- **Framer Motion 11** - Advanced animations, transitions, gestures
- **GSAP 3** - Complex timeline animations (optional, not yet implemented)

### Performance
- Next.js Image Optimization (WebP/AVIF)
- Lazy loading below fold
- Code splitting per route
- Intersection Observer for scroll triggers

---

## Project Structure

```
src/
├── components/
│   ├── animations/          # Reusable animation wrappers
│   │   ├── RevealSection.tsx
│   │   └── StaggerGrid.tsx
│   ├── layout/              # Site-wide layout components
│   │   ├── Header.tsx
│   │   └── Footer.tsx
│   ├── sections/            # Page sections (Hero, etc.)
│   │   ├── Hero.tsx
│   │   └── FeaturedProducts.tsx
│   └── ui/                  # Reusable UI components
│       ├── ProductCard.tsx
│       ├── SpotlightCard.tsx
│       ├── WaitlistForm.tsx
│       └── Countdown.tsx
├── hooks/
│   └── useInView.ts         # Intersection Observer hook
├── pages/
│   ├── _app.tsx             # App wrapper with layout
│   ├── _document.tsx        # HTML document structure
│   ├── index.tsx            # Homepage
│   ├── collections/[slug].tsx
│   ├── products/[slug].tsx
│   ├── drops/index.tsx
│   ├── athletes/
│   │   ├── index.tsx
│   │   └── [slug].tsx
│   └── about/index.tsx
├── styles/
│   └── globals.css          # Global styles + Tailwind
└── utils/
    └── motion.ts            # Shared animation variants
```

---

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Setup

Create `.env.local`:

```env
# If integrating with CMS (e.g., Shopify, Sanity, etc.)
# NEXT_PUBLIC_API_URL=your_api_url
# NEXT_PUBLIC_KLAVIYO_KEY=your_klaviyo_key
```

### 3. Run Development Server

```bash
npm run dev
```

Visit: `http://localhost:3000`

### 4. Build for Production

```bash
npm run build
npm start
```

---

## Key Features Implemented

### ✅ Homepage
- Parallax hero with scroll-triggered opacity
- Animated manifesto strip (infinite scroll)
- Featured products with stagger animation
- Athlete spotlight card with 3D tilt effect
- Waitlist form (inline + sticky mobile footer)
- Brand story section

### ✅ Collection Pages
- Dynamic routing (`/collections/[slug]`)
- Product grid with hover animations
- Filter system (All / In Stock / Drops)
- Staggered entrance animations

### ✅ Product Pages
- Image gallery with thumbnails
- Size selection
- Quantity controls
- Add to cart interaction
- Product details accordion-ready
- Recommended products

### ✅ Drops Page
- Countdown timer to next drop
- Featured drop hero
- Past drops archive grid
- Waitlist CTA integration

### ✅ Athletes Pages
- Athlete directory grid
- Individual athlete profiles
- Hero image with gradient overlay
- Bio + quote section
- "What they train in" product showcase
- Gallery

### ✅ About Page
- Full-screen hero
- Brand story
- VSRL values breakdown (V·S·R·L)
- Mission statement

### ✅ Global Components
- Fixed header with mobile menu overlay
- Cart counter with badge animation
- Footer with sitemap
- Page transitions
- Accessibility features (skip link, focus states, reduced motion)

---

## Animation System

### Implemented Techniques

1. **Parallax Scroll** (Hero)
   - Background moves slower than foreground
   - Uses Framer Motion `useScroll` + `useTransform`

2. **Staggered Grid** (Product grids, athlete cards)
   - Items fade/slide in sequentially
   - Uses `staggerChildren` variant

3. **Scroll-Triggered Reveals**
   - Elements animate when entering viewport
   - Uses `whileInView` with Intersection Observer

4. **3D Tilt** (Athlete spotlight cards)
   - Cards tilt based on mouse position
   - CSS `perspective` + React state

5. **Magnetic Hover** (Ready to implement on CTAs)
   - Button follows cursor subtly
   - Uses Framer Motion springs

6. **Page Transitions**
   - Smooth fade/slide between routes
   - AnimatePresence with route key

### Performance Guardrails

- Animations use GPU-accelerated properties (`transform`, `opacity`)
- `will-change` optimization on scroll elements
- Intersection Observer for lazy animation triggers
- `prefers-reduced-motion` support in CSS + Framer Motion hook

---

## Responsive Design

### Breakpoints
```
Mobile:  320px - 767px
Tablet:  768px - 1023px
Desktop: 1024px+
XL:      1440px+
```

### Mobile-First Approach
- Fluid typography with `clamp()`
- 2-column grids on mobile, 4-column on desktop
- Sticky waitlist footer on mobile only
- Full-screen menu overlay
- Touch-friendly tap targets (min 44px)

---

## Accessibility

### Implemented
- ✅ Semantic HTML5 structure
- ✅ Skip to content link
- ✅ ARIA labels on interactive elements
- ✅ Focus-visible outlines (keyboard navigation)
- ✅ Reduced motion media query fallback
- ✅ Alt text on all images
- ✅ Color contrast WCAG AA compliant

### TODO (if needed)
- [ ] Screen reader testing
- [ ] ARIA live regions for cart updates
- [ ] Form validation error announcements

---

## Integration Points

### CMS / Commerce Platform

Currently using **mock data**. To integrate with a real backend:

#### Shopify Integration
```typescript
// lib/shopify.ts
import { createStorefrontApiClient } from '@shopify/storefront-api-client';

export const client = createStorefrontApiClient({
  storeDomain: process.env.NEXT_PUBLIC_SHOPIFY_DOMAIN!,
  apiVersion: '2024-01',
  publicAccessToken: process.env.NEXT_PUBLIC_SHOPIFY_TOKEN!,
});
```

#### Sanity CMS Integration
```typescript
// lib/sanity.ts
import { createClient } from '@sanity/client';

export const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: 'production',
  useCdn: true,
  apiVersion: '2024-01-01',
});
```

### Waitlist / SMS Capture

#### Klaviyo Integration
```typescript
// lib/klaviyo.ts
export async function subscribeToWaitlist(phone: string) {
  const response = await fetch('https://a.klaviyo.com/api/v2/list/LIST_ID/subscribe', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      api_key: process.env.KLAVIYO_PRIVATE_KEY,
      profiles: [{ phone_number: phone }],
    }),
  });

  return response.json();
}
```

### Analytics

Add to `_app.tsx`:

```typescript
// Google Analytics
import { useEffect } from 'react';
import { useRouter } from 'next/router';

export default function App({ Component, pageProps }: AppProps) {
  const router = useRouter();

  useEffect(() => {
    const handleRouteChange = (url: string) => {
      // @ts-ignore
      window.gtag('config', 'GA_MEASUREMENT_ID', { page_path: url });
    };

    router.events.on('routeChangeComplete', handleRouteChange);
    return () => router.events.off('routeChangeComplete', handleRouteChange);
  }, [router.events]);

  return <Component {...pageProps} />;
}
```

---

## Deployment

### Recommended Platform: Vercel

1. Push code to GitHub
2. Import repo to Vercel
3. Set environment variables
4. Deploy

```bash
# Or manual deploy
vercel --prod
```

### Alternative: Netlify, AWS Amplify, Cloudflare Pages

All support Next.js out of the box.

---

## Performance Optimization Checklist

- [x] Image optimization (WebP/AVIF via next/image)
- [x] Lazy loading below fold
- [x] Code splitting per route
- [x] Font preloading (Google Fonts optimized)
- [x] Tailwind CSS purge in production
- [x] Animation performance (GPU-accelerated)
- [ ] Implement CDN (Cloudflare, Cloudinary)
- [ ] Add service worker for offline support (optional)
- [ ] Bundle size analysis (`npm run build`)

### Target Metrics
- **LCP:** < 2.5s
- **FID:** < 100ms
- **CLS:** < 0.1
- **Lighthouse Score:** 90+

---

## SEO Setup

### Implemented
- Meta tags in each page (`<Head>` component)
- Semantic HTML structure
- Next.js automatic sitemap generation (configure in `next.config.js`)

### TODO
- [ ] Add `robots.txt`
- [ ] Generate `sitemap.xml`
- [ ] Add structured data (JSON-LD for products)
- [ ] Open Graph images per page

Example structured data:

```typescript
// components/StructuredData.tsx
export function ProductStructuredData({ product }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    image: product.image,
    description: product.description,
    offers: {
      '@type': 'Offer',
      price: product.price,
      priceCurrency: 'USD',
      availability: product.inStock
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
```

---

## Testing

### Manual Testing Checklist
- [ ] Navigation works on all pages
- [ ] Mobile menu opens/closes
- [ ] Product cards hover effects
- [ ] Add to cart interaction
- [ ] Waitlist form submission
- [ ] Countdown timer accuracy
- [ ] Image lazy loading
- [ ] Page transitions smooth
- [ ] Reduced motion fallback
- [ ] Keyboard navigation

### Automated Testing (Optional)

```bash
# Install testing libraries
npm install --save-dev @testing-library/react @testing-library/jest-dom jest

# Run tests
npm test
```

---

## Customization Guide

### Change Brand Colors

Edit `tailwind.config.js`:

```javascript
colors: {
  bg: {
    primary: '#YOUR_COLOR',
    secondary: '#YOUR_COLOR',
  },
  accent: {
    DEFAULT: '#YOUR_COLOR',
  },
}
```

### Change Typography

Edit `tailwind.config.js`:

```javascript
fontFamily: {
  display: ['YourFont', 'system-ui'],
  body: ['YourFont', 'system-ui'],
},
```

Update Google Fonts in `_document.tsx`.

### Add New Animations

1. Create variant in `src/utils/motion.ts`
2. Use in component with Framer Motion
3. Test performance (60fps target)

### Add New Page

1. Create file in `src/pages/`
2. Add link in Header/Footer
3. Update sitemap

---

## Known Limitations / Future Enhancements

### Current Limitations
- Mock data (no real CMS/eCommerce integration)
- Waitlist form doesn't submit to real API
- No shopping cart state management
- No user authentication

### Recommended Next Steps
1. **Integrate Shopify** for eCommerce backend
2. **Add cart state** with Context API or Zustand
3. **Implement checkout** flow
4. **Add user accounts** (order history, saved items)
5. **Set up email/SMS** automation (Klaviyo)
6. **A/B testing** infrastructure (Google Optimize, Vercel)
7. **Analytics dashboard** (Google Analytics 4, Mixpanel)

---

## Support & Maintenance

### Common Issues

**Q: Animations are laggy on mobile**
A: Reduce animation complexity, limit parallax, check device performance

**Q: Images not loading**
A: Check `next.config.js` domains whitelist, verify image URLs

**Q: Tailwind styles not applying**
A: Run `npm run dev` again, check `content` paths in `tailwind.config.js`

**Q: Build fails**
A: Check TypeScript errors, verify all imports, run `npm install`

### Performance Monitoring

Use Vercel Analytics or add:

```typescript
// lib/analytics.ts
export function trackEvent(name: string, properties?: object) {
  // Google Analytics
  // @ts-ignore
  window.gtag('event', name, properties);

  // Custom analytics
  fetch('/api/analytics', {
    method: 'POST',
    body: JSON.stringify({ event: name, ...properties }),
  });
}
```

---

## Credits & Resources

- **Design System**: Custom VSRL brand guidelines
- **Typography**: Inter, Inter Tight (Google Fonts)
- **Images**: Unsplash (replace with real product photography)
- **Icons**: Unicode symbols (replace with icon library if needed)
- **Motion**: Framer Motion documentation
- **Performance**: Next.js docs, web.dev

---

## License

Proprietary - VSRL Brand

---

**Ready to deploy.** Follow setup instructions and integrate with your commerce platform of choice.
