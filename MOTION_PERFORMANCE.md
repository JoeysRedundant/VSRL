# VSRL MOTION & PERFORMANCE STRATEGY
## Advanced Animations with Performance Guardrails

---

## PHILOSOPHY

Motion should:
- **Enhance**, not distract
- **Guide** user attention
- **Reinforce** brand identity (surgical precision, warrior confidence)
- **Delight** without sacrificing speed
- **Respect** user preferences (`prefers-reduced-motion`)

---

## MOTION PRINCIPLES

### 1. Surgical Precision
Every animation is intentional, timed perfectly, never excessive.

### 2. Power Moves
Transitions feel confident and bold, not timid. Use easing curves that convey strength.

### 3. Layered Choreography
Elements don't all move at once. Stagger creates rhythm and hierarchy.

### 4. Performance First
60fps minimum. No jank. Optimize or remove.

---

## ANIMATION TECHNIQUES

### 1. HERO PARALLAX SCROLL

**Effect:** Background image moves slower than foreground content, creating depth.

**Implementation (Framer Motion):**
```jsx
import { motion, useScroll, useTransform } from 'framer-motion';

export function HeroParallax() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  
  return (
    <section className="hero">
      <motion.div 
        className="hero-image"
        style={{ y }}
      >
        <img src="/hero.jpg" alt="Athlete" />
      </motion.div>
      <div className="hero-content">
        <h1>FORGED IN THE GYM</h1>
      </div>
    </section>
  );
}
```

**Performance:**
- Use `transform` (GPU-accelerated)
- Limit parallax distance (0-150px max)
- `will-change: transform` on scroll elements

---

### 2. STAGGERED PRODUCT GRID

**Effect:** Products fade in and slide up one after another, not all at once.

**Implementation (Framer Motion):**
```jsx
import { motion } from 'framer-motion';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.4,
      ease: [0.16, 1, 0.3, 1]
    }
  }
};

export function ProductGrid({ products }) {
  return (
    <motion.div 
      className="grid grid-4"
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-100px" }}
    >
      {products.map(product => (
        <motion.article 
          key={product.id}
          className="product-card"
          variants={item}
        >
          {/* Product content */}
        </motion.article>
      ))}
    </motion.div>
  );
}
```

**Performance:**
- Limit stagger to 8-12 items max per batch
- Use `whileInView` for lazy animation trigger
- `viewport={{ once: true }}` prevents re-animation on scroll back

---

### 3. MAGNETIC HOVER (CTAs)

**Effect:** Button subtly follows cursor position on hover, creating magnetic pull.

**Implementation (Framer Motion):**
```jsx
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useRef } from 'react';

export function MagneticButton({ children }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const springConfig = { damping: 15, stiffness: 150 };
  const xSpring = useSpring(x, springConfig);
  const ySpring = useSpring(y, springConfig);
  
  function handleMouseMove(e) {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const deltaX = (e.clientX - centerX) * 0.3;
    const deltaY = (e.clientY - centerY) * 0.3;
    x.set(deltaX);
    y.set(deltaY);
  }
  
  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }
  
  return (
    <motion.button
      ref={ref}
      className="btn btn-primary"
      style={{ x: xSpring, y: ySpring }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </motion.button>
  );
}
```

**Performance:**
- Limited to hero/primary CTAs only (not every button)
- Uses springs for natural physics
- Multiply by 0.3 to keep movement subtle

---

### 4. SCROLL-TRIGGERED REVEALS (GSAP)

**Effect:** Elements fade/slide in as they enter viewport.

**Implementation (GSAP + ScrollTrigger):**
```jsx
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function RevealSection({ children }) {
  const ref = useRef(null);
  
  useEffect(() => {
    const el = ref.current;
    
    gsap.fromTo(el, 
      { 
        opacity: 0, 
        y: 60 
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 80%',
          end: 'top 20%',
          toggleActions: 'play none none reverse'
        }
      }
    );
    
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);
  
  return (
    <div ref={ref}>
      {children}
    </div>
  );
}
```

**Performance:**
- Use `toggleActions: 'play none none reverse'` for smooth back-scrolling
- Kill ScrollTrigger instances on unmount to prevent memory leaks
- Batch similar animations (don't create 100 ScrollTriggers for 100 elements)

---

### 5. 3D TILT (ATHLETE SPOTLIGHT)

**Effect:** Card tilts in 3D space following mouse position.

**Implementation (React + CSS):**
```jsx
import { useState } from 'react';

export function TiltCard({ children }) {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  
  function handleMouseMove(e) {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;
    
    setRotation({ x: rotateX, y: rotateY });
  }
  
  function handleMouseLeave() {
    setRotation({ x: 0, y: 0 });
  }
  
  return (
    <div
      className="spotlight-card"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
        transition: 'transform 0.1s ease-out'
      }}
    >
      {children}
    </div>
  );
}
```

**Performance:**
- Use `perspective` for 3D depth
- Keep rotation limited (-10° to 10°)
- Desktop only (disable on mobile/touch)

---

### 6. PAGE TRANSITIONS

**Effect:** Smooth fade/slide when navigating between pages.

**Implementation (Next.js + Framer Motion):**
```jsx
// _app.js or layout
import { AnimatePresence, motion } from 'framer-motion';
import { useRouter } from 'next/router';

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  enter: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] }
  },
  exit: { 
    opacity: 0, 
    y: -20,
    transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] }
  }
};

export default function MyApp({ Component, pageProps }) {
  const router = useRouter();
  
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={router.pathname}
        variants={pageVariants}
        initial="initial"
        animate="enter"
        exit="exit"
      >
        <Component {...pageProps} />
      </motion.div>
    </AnimatePresence>
  );
}
```

---

### 7. MICRO-INTERACTIONS

**Effect:** Subtle feedback on user actions.

#### Button Press
```css
.btn {
  transition: transform 100ms cubic-bezier(0.4, 0, 0.2, 1);
}

.btn:active {
  transform: scale(0.97);
}
```

#### Add to Cart Success
```jsx
import { motion } from 'framer-motion';

function AddToCartButton({ onClick }) {
  const [added, setAdded] = useState(false);
  
  async function handleClick() {
    await onClick();
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }
  
  return (
    <motion.button
      className="btn btn-primary"
      onClick={handleClick}
      animate={added ? { scale: [1, 1.05, 1] } : {}}
      transition={{ duration: 0.3 }}
    >
      {added ? '✓ Added' : 'Add to Cart'}
    </motion.button>
  );
}
```

#### Cart Badge Bounce
```css
@keyframes badge-bounce {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.2); }
}

.cart-count {
  animation: badge-bounce 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
}
```

---

### 8. LOADING STATES

**Effect:** Smooth skeleton loaders and spinners.

#### Skeleton Screen
```jsx
import { motion } from 'framer-motion';

export function ProductSkeleton() {
  return (
    <div className="product-card">
      <motion.div 
        className="skeleton skeleton-image"
        animate={{ 
          backgroundPosition: ['200% 0', '-200% 0'] 
        }}
        transition={{ 
          duration: 1.5, 
          repeat: Infinity,
          ease: 'linear'
        }}
      />
      <div className="skeleton skeleton-text" />
      <div className="skeleton skeleton-text" style={{ width: '60%' }} />
    </div>
  );
}
```

#### Spinner
```jsx
import { motion } from 'framer-motion';

export function Spinner() {
  return (
    <motion.div
      className="spinner"
      animate={{ rotate: 360 }}
      transition={{ 
        duration: 1, 
        repeat: Infinity, 
        ease: 'linear' 
      }}
    />
  );
}
```

---

### 9. HORIZONTAL SCROLL (FEATURED PRODUCTS)

**Effect:** Touch-friendly horizontal scroll with momentum.

**Implementation (Framer Motion):**
```jsx
import { motion } from 'framer-motion';
import { useRef } from 'react';

export function HorizontalScroll({ items }) {
  const constraintsRef = useRef(null);
  
  return (
    <div ref={constraintsRef} className="scroll-container">
      <motion.div 
        className="scroll-content"
        drag="x"
        dragConstraints={constraintsRef}
        dragElastic={0.1}
        whileTap={{ cursor: 'grabbing' }}
      >
        {items.map(item => (
          <div key={item.id} className="scroll-item">
            {item.content}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
```

```css
.scroll-container {
  overflow: hidden;
  cursor: grab;
}

.scroll-content {
  display: flex;
  gap: var(--space-xl);
  padding: var(--space-xl);
}

.scroll-item {
  flex: 0 0 300px;
}
```

---

### 10. MENU OVERLAY ANIMATION

**Effect:** Full-screen menu slides in from top with staggered links.

**Implementation (Framer Motion):**
```jsx
import { motion, AnimatePresence } from 'framer-motion';

const overlayVariants = {
  closed: { y: '-100%' },
  open: { 
    y: 0,
    transition: { 
      duration: 0.6, 
      ease: [0.16, 1, 0.3, 1] 
    }
  }
};

const linksVariants = {
  closed: { opacity: 0, y: 20 },
  open: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.3 + (i * 0.1),
      duration: 0.4,
      ease: [0.16, 1, 0.3, 1]
    }
  })
};

export function MenuOverlay({ isOpen, onClose }) {
  const links = ['Shop', 'Drops', 'Athletes', 'About'];
  
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="menu-overlay"
          variants={overlayVariants}
          initial="closed"
          animate="open"
          exit="closed"
        >
          <button className="menu-close" onClick={onClose}>×</button>
          <nav className="menu-nav">
            {links.map((link, i) => (
              <motion.a
                key={link}
                href={`/${link.toLowerCase()}`}
                className="menu-link"
                custom={i}
                variants={linksVariants}
              >
                {link}
              </motion.a>
            ))}
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
```

---

## PERFORMANCE GUARDRAILS

### 1. GPU Acceleration
Only animate properties that use GPU:
- `transform` (translate, scale, rotate)
- `opacity`
- `filter` (with caution)

**Avoid animating:**
- `width`, `height`, `top`, `left` (triggers layout)
- `color`, `background-color` (triggers paint, but acceptable for hover)

### 2. Will-Change Optimization
```css
/* Add to elements that will animate */
.hero-image {
  will-change: transform;
}

/* Remove after animation completes */
.animated-element.done {
  will-change: auto;
}
```

**Caution:** Don't overuse. Too many `will-change` declarations hurt performance.

### 3. Intersection Observer for Scroll Triggers
```jsx
import { useEffect, useRef, useState } from 'react';

export function useInView(options = {}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting);
    }, {
      threshold: 0.1,
      ...options
    });
    
    if (ref.current) {
      observer.observe(ref.current);
    }
    
    return () => observer.disconnect();
  }, []);
  
  return [ref, inView];
}

// Usage
function AnimatedSection() {
  const [ref, inView] = useInView();
  
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : {}}
    >
      Content
    </motion.div>
  );
}
```

### 4. Lazy Load Below Fold
```jsx
import { Suspense, lazy } from 'react';

const HeavyComponent = lazy(() => import('./HeavyComponent'));

function Page() {
  return (
    <>
      <Hero /> {/* Above fold: load immediately */}
      <Suspense fallback={<Skeleton />}>
        <HeavyComponent /> {/* Below fold: lazy load */}
      </Suspense>
    </>
  );
}
```

### 5. Image Optimization
```jsx
// Next.js Image component (auto-optimizes)
import Image from 'next/image';

<Image
  src="/hero.jpg"
  alt="Athlete"
  width={1920}
  height={1080}
  priority // For above-fold images
  quality={85}
  placeholder="blur"
  blurDataURL="data:image/..."
/>

// Below fold: lazy load
<Image
  src="/product.jpg"
  alt="Product"
  width={800}
  height={1000}
  loading="lazy"
/>
```

### 6. Throttle/Debounce Scroll Events
```js
import { throttle } from 'lodash';

useEffect(() => {
  const handleScroll = throttle(() => {
    // Scroll logic
  }, 100); // Fire at most once per 100ms
  
  window.addEventListener('scroll', handleScroll);
  return () => window.removeEventListener('scroll', handleScroll);
}, []);
```

### 7. Reduced Motion Fallback
```jsx
import { useReducedMotion } from 'framer-motion';

function AnimatedComponent() {
  const shouldReduceMotion = useReducedMotion();
  
  return (
    <motion.div
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: shouldReduceMotion ? 0.01 : 0.6 
      }}
    >
      Content
    </motion.div>
  );
}
```

```css
/* CSS fallback */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

### 8. Bundle Size Monitoring
- **Framer Motion:** ~50kb gzipped (tree-shakeable)
- **GSAP Core + ScrollTrigger:** ~25kb gzipped
- **Three.js (if needed):** ~150kb gzipped (use selective imports)

**Strategy:**
- Use Framer Motion for most animations
- Add GSAP only if complex timelines needed
- Avoid Three.js unless adding 3D backgrounds (use sparingly)

### 9. Performance Budget
- **LCP (Largest Contentful Paint):** < 2.5s
- **FID (First Input Delay):** < 100ms
- **CLS (Cumulative Layout Shift):** < 0.1
- **FPS:** 60fps minimum during animations
- **Time to Interactive:** < 3.5s (mobile)

### 10. Lighthouse Audit Checklist
- ✅ Images served in WebP/AVIF
- ✅ No render-blocking resources
- ✅ Lazy load offscreen images
- ✅ Preload critical assets (hero image, fonts)
- ✅ Code splitting (per-route)
- ✅ Minified JS/CSS
- ✅ No unused CSS (PurgeCSS with Tailwind)
- ✅ HTTP/2 or HTTP/3
- ✅ Compression (Brotli > Gzip)

---

## ANIMATION TIMELINE (HOMEPAGE)

```
[Page Load]
├─ 0ms: Hero image fades in (priority preload)
├─ 100ms: Hero title slides up + fade in
├─ 300ms: Hero subtitle slides up + fade in
├─ 500ms: Hero CTA slides up + fade in
│
[User Scrolls to 20vh]
├─ Manifesto strip parallax starts
│
[User Scrolls to 40vh]
├─ Featured products section enters viewport
├─ Products stagger in (0.1s delay each, max 4 visible)
│
[User Scrolls to 100vh]
├─ Athlete spotlight card enters
├─ Tilt effect activates on hover
│
[User Scrolls to 150vh]
├─ Waitlist section reveals
├─ Form input focus state ready
│
[User Scrolls to 200vh]
├─ Product grid enters
├─ Grid items stagger in (batch of 12)
│
[User Hovers Product Card]
├─ Image scales 1.05x (300ms)
├─ Quick Add button slides up (300ms)
│
[User Clicks Add to Cart]
├─ Button scales 0.97x (100ms press)
├─ Cart badge bounces (400ms)
├─ Cart count updates with spring animation
│
[User Opens Cart]
├─ Cart drawer slides from right (300ms)
├─ Items fade in with stagger (0.1s each)
```

---

## CODE ORGANIZATION

### Directory Structure
```
src/
├── components/
│   ├── animations/
│   │   ├── RevealSection.jsx
│   │   ├── StaggerGrid.jsx
│   │   ├── TiltCard.jsx
│   │   └── MagneticButton.jsx
│   ├── ui/
│   │   ├── Button.jsx
│   │   ├── ProductCard.jsx
│   │   └── SpotlightCard.jsx
│   └── layout/
│       ├── Header.jsx
│       ├── Footer.jsx
│       └── CartDrawer.jsx
├── hooks/
│   ├── useInView.js
│   ├── useReducedMotion.js
│   └── useScrollProgress.js
└── utils/
    ├── motion.js (shared variants)
    └── easing.js (custom easing curves)
```

### Shared Motion Variants
```js
// utils/motion.js
export const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
  }
};

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

export const scaleIn = {
  hidden: { scale: 0.9, opacity: 0 },
  visible: { 
    scale: 1, 
    opacity: 1,
    transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] }
  }
};
```

---

## TESTING ANIMATIONS

### Manual Testing Checklist
- [ ] All animations run at 60fps (Chrome DevTools Performance tab)
- [ ] No layout shifts (CLS < 0.1)
- [ ] Reduced motion preference respected
- [ ] Mobile animations feel smooth (test on real device)
- [ ] No animation conflicts (multiple triggers)
- [ ] Exit animations work (not just enter)
- [ ] Page transitions don't flicker
- [ ] Loading states are smooth

### Performance Testing Tools
1. **Lighthouse:** Overall performance score
2. **WebPageTest:** Detailed filmstrip view
3. **Chrome DevTools:**
   - Performance tab (frame rate, paint events)
   - Rendering tab (enable "Paint flashing")
4. **React DevTools Profiler:** Component render times

---

## PROGRESSIVE ENHANCEMENT

### Level 1: No JavaScript
- Site is fully functional
- Navigation works
- Forms submit
- No animations

### Level 2: JavaScript Enabled
- Animations load
- Intersection observers active
- Lazy loading enabled

### Level 3: High-Performance Device
- Advanced animations (3D tilt, parallax)
- WebGL backgrounds (if implemented)
- Full motion richness

---

## FINAL PERFORMANCE TARGETS

| Metric | Target | Tool |
|--------|--------|------|
| **Lighthouse Performance** | 90+ | Chrome DevTools |
| **LCP** | < 2.5s | Lighthouse |
| **FID** | < 100ms | Lighthouse |
| **CLS** | < 0.1 | Lighthouse |
| **FPS (Scrolling)** | 60fps | Chrome Performance |
| **Bundle Size (JS)** | < 200kb gzipped | Webpack Analyzer |
| **Time to Interactive** | < 3.5s mobile | WebPageTest |

---

**Motion & Performance Strategy Complete.**

Next: Implement the full site with all systems integrated.
