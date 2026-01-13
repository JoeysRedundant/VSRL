# VSRL UI KIT
## Component Library & Design Tokens

---

## DESIGN TOKENS

### Color Tokens
```css
:root {
  /* Primary */
  --color-bg-primary: #FEFEFE;
  --color-bg-secondary: #F8F8F8;
  --color-text-primary: #0A0A0A;
  --color-text-secondary: #8B8B8B;
  
  /* Neutrals */
  --color-border-light: #DADADA;
  --color-divider: #E5E5E5;
  --color-shadow: rgba(10, 10, 10, 0.08);
  
  /* Accent */
  --color-accent: #D32F2F;
  --color-accent-hover: #B71C1C;
  --color-accent-light: rgba(211, 47, 47, 0.1);
  
  /* Status */
  --color-success: #2E7D32;
  --color-warning: #F57C00;
  --color-error: #D32F2F;
  
  /* Interactive */
  --color-hover-overlay: rgba(10, 10, 10, 0.04);
  --color-active-overlay: rgba(10, 10, 10, 0.08);
  --color-disabled: #BDBDBD;
}
```

### Typography Tokens
```css
:root {
  /* Font Families */
  --font-display: 'Inter Tight', 'Bebas Neue', 'Oswald', system-ui, sans-serif;
  --font-body: 'Inter', system-ui, -apple-system, sans-serif;
  
  /* Font Sizes (Fluid) */
  --text-display: clamp(3.5rem, 8vw, 9rem);
  --text-h1: clamp(2.5rem, 5vw, 5rem);
  --text-h2: clamp(1.75rem, 3vw, 3rem);
  --text-h3: clamp(1.25rem, 2vw, 2rem);
  --text-body: clamp(1rem, 1.5vw, 1.125rem);
  --text-small: 0.875rem;
  --text-micro: 0.75rem;
  
  /* Font Weights */
  --weight-regular: 400;
  --weight-medium: 500;
  --weight-semibold: 600;
  --weight-bold: 700;
  --weight-black: 900;
  
  /* Line Heights */
  --leading-tight: 1.1;
  --leading-normal: 1.5;
  --leading-relaxed: 1.6;
  
  /* Letter Spacing */
  --tracking-tight: -0.04em;
  --tracking-tighter: -0.02em;
  --tracking-normal: 0;
  --tracking-wide: 0.02em;
}
```

### Spacing Tokens
```css
:root {
  --space-xs: 0.25rem;   /* 4px */
  --space-sm: 0.5rem;    /* 8px */
  --space-md: 1rem;      /* 16px */
  --space-lg: 1.5rem;    /* 24px */
  --space-xl: 2rem;      /* 32px */
  --space-2xl: 3rem;     /* 48px */
  --space-3xl: 4rem;     /* 64px */
  --space-4xl: 6rem;     /* 96px */
  --space-5xl: 8rem;     /* 128px */
}
```

### Layout Tokens
```css
:root {
  --container-max: 1440px;
  --container-padding: clamp(1.5rem, 4vw, 5rem);
  --grid-gap: clamp(1rem, 2vw, 2rem);
  
  /* Breakpoints (for JS) */
  --breakpoint-mobile: 320px;
  --breakpoint-tablet: 768px;
  --breakpoint-desktop: 1024px;
  --breakpoint-xl: 1440px;
}
```

### Motion Tokens
```css
:root {
  /* Duration */
  --duration-micro: 150ms;
  --duration-standard: 300ms;
  --duration-emphasis: 600ms;
  --duration-cinematic: 1200ms;
  
  /* Easing */
  --ease-power: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-surgical: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-elastic: cubic-bezier(0.68, -0.55, 0.265, 1.55);
}
```

### Radius Tokens
```css
:root {
  --radius-none: 0;
  --radius-sm: 2px;
  --radius-md: 4px;
  --radius-lg: 8px;
  --radius-xl: 16px;
  --radius-full: 9999px;
}
```

### Shadow Tokens
```css
:root {
  --shadow-sm: 0 1px 2px var(--color-shadow);
  --shadow-md: 0 4px 8px var(--color-shadow);
  --shadow-lg: 0 8px 16px var(--color-shadow);
  --shadow-xl: 0 16px 32px var(--color-shadow);
}
```

---

## GRID SYSTEM

### Container
```css
.container {
  max-width: var(--container-max);
  margin-inline: auto;
  padding-inline: var(--container-padding);
}
```

### Grid
```css
.grid {
  display: grid;
  gap: var(--grid-gap);
}

.grid-2 { grid-template-columns: repeat(2, 1fr); }
.grid-3 { grid-template-columns: repeat(3, 1fr); }
.grid-4 { grid-template-columns: repeat(4, 1fr); }

/* Responsive */
@media (max-width: 1023px) {
  .grid-4 { grid-template-columns: repeat(3, 1fr); }
}

@media (max-width: 767px) {
  .grid-3,
  .grid-4 { grid-template-columns: repeat(2, 1fr); }
}
```

---

## COMPONENT: NAVIGATION

### Desktop Header
```html
<header class="header">
  <div class="container">
    <nav class="nav">
      <a href="/" class="logo">VSRL</a>
      <ul class="nav-links">
        <li><a href="/collections/shorts">Shop</a></li>
        <li><a href="/drops">Drops</a></li>
        <li><a href="/athletes">Athletes</a></li>
      </ul>
      <button class="cart-button">
        Cart <span class="cart-count">2</span>
      </button>
    </nav>
  </div>
</header>
```

```css
.header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  background: var(--color-bg-primary);
  border-bottom: 1px solid var(--color-border-light);
  z-index: 100;
  backdrop-filter: blur(8px);
  background: rgba(254, 254, 254, 0.95);
}

.nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 80px;
}

.logo {
  font-family: var(--font-display);
  font-size: 1.5rem;
  font-weight: var(--weight-black);
  letter-spacing: var(--tracking-tight);
  color: var(--color-text-primary);
  text-decoration: none;
}

.nav-links {
  display: flex;
  gap: var(--space-xl);
  list-style: none;
}

.nav-links a {
  font-size: var(--text-body);
  font-weight: var(--weight-medium);
  color: var(--color-text-primary);
  text-decoration: none;
  transition: color var(--duration-micro) var(--ease-surgical);
}

.nav-links a:hover {
  color: var(--color-text-secondary);
}

.cart-button {
  position: relative;
  padding: var(--space-sm) var(--space-md);
  border: 1px solid var(--color-border-light);
  background: transparent;
  cursor: pointer;
}

.cart-count {
  position: absolute;
  top: -6px;
  right: -6px;
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-accent);
  color: white;
  font-size: var(--text-micro);
  border-radius: var(--radius-full);
}
```

### Mobile Menu Overlay
```html
<div class="menu-overlay" data-state="closed">
  <button class="menu-close">×</button>
  <nav class="menu-nav">
    <a href="/collections/shorts" class="menu-link">Shop</a>
    <a href="/drops" class="menu-link">Drops</a>
    <a href="/athletes" class="menu-link">Athletes</a>
    <a href="/about" class="menu-link">About</a>
  </nav>
  <div class="menu-footer">
    <a href="#">Instagram</a>
    <a href="#">Twitter</a>
    <a href="#">Contact</a>
  </div>
</div>
```

```css
.menu-overlay {
  position: fixed;
  inset: 0;
  background: var(--color-bg-primary);
  z-index: 200;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  opacity: 0;
  pointer-events: none;
  transition: opacity var(--duration-standard) var(--ease-surgical);
}

.menu-overlay[data-state="open"] {
  opacity: 1;
  pointer-events: auto;
}

.menu-nav {
  display: flex;
  flex-direction: column;
  gap: var(--space-2xl);
}

.menu-link {
  font-family: var(--font-display);
  font-size: var(--text-h1);
  font-weight: var(--weight-black);
  letter-spacing: var(--tracking-tight);
  color: var(--color-text-primary);
  text-decoration: none;
}
```

---

## COMPONENT: HERO

### Hero Section
```html
<section class="hero">
  <div class="hero-content">
    <h1 class="hero-title">FORGED<br>IN THE GYM</h1>
    <p class="hero-subtitle">VSRL SS26 · DROPS 01.20</p>
    <button class="hero-cta">Join Waitlist</button>
  </div>
  <div class="hero-image">
    <img src="/hero.jpg" alt="Athlete training" />
  </div>
  <div class="hero-scroll">↓</div>
</section>
```

```css
.hero {
  position: relative;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.hero-image {
  position: absolute;
  inset: 0;
  z-index: -1;
}

.hero-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

.hero-content {
  text-align: center;
  z-index: 10;
  color: var(--color-bg-primary);
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
}

.hero-title {
  font-family: var(--font-display);
  font-size: var(--text-display);
  font-weight: var(--weight-black);
  letter-spacing: var(--tracking-tight);
  line-height: var(--leading-tight);
  margin-bottom: var(--space-md);
  text-transform: uppercase;
}

.hero-subtitle {
  font-size: var(--text-body);
  font-weight: var(--weight-medium);
  letter-spacing: var(--tracking-wide);
  margin-bottom: var(--space-2xl);
  text-transform: uppercase;
}

.hero-cta {
  /* See Button component below */
}

.hero-scroll {
  position: absolute;
  bottom: var(--space-2xl);
  left: 50%;
  transform: translateX(-50%);
  font-size: var(--text-h2);
  animation: bounce 2s infinite;
}

@keyframes bounce {
  0%, 100% { transform: translateX(-50%) translateY(0); }
  50% { transform: translateX(-50%) translateY(10px); }
}
```

---

## COMPONENT: BUTTON

### Primary Button
```html
<button class="btn btn-primary">Add to Cart</button>
<button class="btn btn-secondary">Shop Now</button>
<button class="btn btn-accent">Join Waitlist</button>
```

```css
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-md) var(--space-2xl);
  font-family: var(--font-display);
  font-size: var(--text-body);
  font-weight: var(--weight-bold);
  letter-spacing: var(--tracking-wide);
  text-transform: uppercase;
  text-decoration: none;
  border: 2px solid transparent;
  cursor: pointer;
  transition: all var(--duration-micro) var(--ease-surgical);
  border-radius: var(--radius-sm);
}

.btn-primary {
  background: var(--color-text-primary);
  color: var(--color-bg-primary);
  border-color: var(--color-text-primary);
}

.btn-primary:hover {
  background: transparent;
  color: var(--color-text-primary);
}

.btn-secondary {
  background: transparent;
  color: var(--color-text-primary);
  border-color: var(--color-text-primary);
}

.btn-secondary:hover {
  background: var(--color-text-primary);
  color: var(--color-bg-primary);
}

.btn-accent {
  background: var(--color-accent);
  color: white;
  border-color: var(--color-accent);
}

.btn-accent:hover {
  background: var(--color-accent-hover);
  border-color: var(--color-accent-hover);
}

.btn:disabled {
  background: var(--color-disabled);
  border-color: var(--color-disabled);
  cursor: not-allowed;
  opacity: 0.6;
}
```

---

## COMPONENT: PRODUCT CARD

### Product Grid Item
```html
<article class="product-card">
  <a href="/products/apex-shorts" class="product-link">
    <div class="product-image">
      <img src="/product.jpg" alt="Apex Training Shorts" />
      <div class="product-badge">New</div>
      <button class="product-quick-add">Quick Add</button>
    </div>
    <div class="product-info">
      <h3 class="product-name">Apex Training Shorts</h3>
      <p class="product-price">$48</p>
    </div>
  </a>
</article>
```

```css
.product-card {
  position: relative;
  background: var(--color-bg-primary);
  transition: transform var(--duration-micro) var(--ease-surgical);
}

.product-card:hover {
  transform: translateY(-4px);
}

.product-link {
  display: block;
  text-decoration: none;
  color: inherit;
}

.product-image {
  position: relative;
  aspect-ratio: 3 / 4;
  overflow: hidden;
  background: var(--color-bg-secondary);
  margin-bottom: var(--space-md);
}

.product-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform var(--duration-standard) var(--ease-power);
}

.product-card:hover .product-image img {
  transform: scale(1.05);
}

.product-badge {
  position: absolute;
  top: var(--space-md);
  left: var(--space-md);
  padding: var(--space-xs) var(--space-sm);
  background: var(--color-accent);
  color: white;
  font-size: var(--text-micro);
  font-weight: var(--weight-bold);
  text-transform: uppercase;
  letter-spacing: var(--tracking-wide);
}

.product-quick-add {
  position: absolute;
  bottom: var(--space-md);
  left: 50%;
  transform: translateX(-50%) translateY(100%);
  padding: var(--space-sm) var(--space-lg);
  background: var(--color-text-primary);
  color: var(--color-bg-primary);
  border: none;
  font-weight: var(--weight-bold);
  font-size: var(--text-small);
  text-transform: uppercase;
  cursor: pointer;
  opacity: 0;
  transition: all var(--duration-standard) var(--ease-power);
}

.product-card:hover .product-quick-add {
  transform: translateX(-50%) translateY(0);
  opacity: 1;
}

.product-info {
  padding: 0 var(--space-sm);
}

.product-name {
  font-size: var(--text-body);
  font-weight: var(--weight-semibold);
  margin-bottom: var(--space-xs);
}

.product-price {
  font-size: var(--text-body);
  font-weight: var(--weight-medium);
  color: var(--color-text-secondary);
}

/* Sold Out Variant */
.product-card.sold-out .product-image {
  opacity: 0.6;
  filter: grayscale(100%);
}

.product-card.sold-out .product-badge {
  background: var(--color-text-secondary);
}
```

---

## COMPONENT: ATHLETE SPOTLIGHT CARD

### Spotlight Card
```html
<article class="spotlight-card">
  <div class="spotlight-image">
    <img src="/athlete.jpg" alt="Marcus Chen" />
  </div>
  <div class="spotlight-content">
    <h3 class="spotlight-name">Marcus Chen</h3>
    <p class="spotlight-discipline">Powerlifter</p>
    <a href="/athletes/marcus-chen" class="spotlight-link">Their Story →</a>
  </div>
</article>
```

```css
.spotlight-card {
  position: relative;
  aspect-ratio: 3 / 4;
  overflow: hidden;
  cursor: pointer;
}

.spotlight-image {
  position: absolute;
  inset: 0;
}

.spotlight-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform var(--duration-emphasis) var(--ease-power);
}

.spotlight-card:hover .spotlight-image img {
  transform: scale(1.08);
}

.spotlight-content {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: var(--space-2xl);
  background: linear-gradient(to top, rgba(10, 10, 10, 0.9), transparent);
  color: white;
}

.spotlight-name {
  font-family: var(--font-display);
  font-size: var(--text-h2);
  font-weight: var(--weight-black);
  letter-spacing: var(--tracking-tight);
  margin-bottom: var(--space-xs);
}

.spotlight-discipline {
  font-size: var(--text-small);
  font-weight: var(--weight-medium);
  text-transform: uppercase;
  letter-spacing: var(--tracking-wide);
  opacity: 0.8;
  margin-bottom: var(--space-md);
}

.spotlight-link {
  display: inline-block;
  color: white;
  text-decoration: none;
  font-weight: var(--weight-semibold);
  border-bottom: 1px solid white;
  transition: opacity var(--duration-micro) var(--ease-surgical);
}

.spotlight-link:hover {
  opacity: 0.7;
}
```

---

## COMPONENT: WAITLIST FORM

### Inline Waitlist Section
```html
<section class="waitlist-section">
  <div class="container">
    <h2 class="waitlist-title">Never Miss a Drop</h2>
    <p class="waitlist-description">
      Get SMS alerts for new releases, restocks, and exclusive early access.
    </p>
    <form class="waitlist-form">
      <input 
        type="tel" 
        class="waitlist-input" 
        placeholder="(555) 123-4567"
        required
      />
      <button type="submit" class="btn btn-accent">Join Waitlist</button>
    </form>
    <p class="waitlist-legal">
      By submitting, you agree to receive SMS updates. Reply STOP to unsubscribe.
    </p>
  </div>
</section>
```

```css
.waitlist-section {
  padding: var(--space-5xl) 0;
  text-align: center;
  background: var(--color-bg-secondary);
}

.waitlist-title {
  font-family: var(--font-display);
  font-size: var(--text-h1);
  font-weight: var(--weight-black);
  letter-spacing: var(--tracking-tight);
  margin-bottom: var(--space-md);
  text-transform: uppercase;
}

.waitlist-description {
  font-size: var(--text-body);
  color: var(--color-text-secondary);
  margin-bottom: var(--space-2xl);
  max-width: 600px;
  margin-inline: auto;
}

.waitlist-form {
  display: flex;
  gap: var(--space-md);
  max-width: 600px;
  margin: 0 auto var(--space-md);
}

.waitlist-input {
  flex: 1;
  padding: var(--space-md) var(--space-lg);
  border: 2px solid var(--color-border-light);
  background: var(--color-bg-primary);
  font-size: var(--text-body);
  border-radius: var(--radius-sm);
  transition: border-color var(--duration-micro) var(--ease-surgical);
}

.waitlist-input:focus {
  outline: none;
  border-color: var(--color-text-primary);
}

.waitlist-legal {
  font-size: var(--text-small);
  color: var(--color-text-secondary);
}

/* Mobile: Stack vertically */
@media (max-width: 767px) {
  .waitlist-form {
    flex-direction: column;
  }
}
```

---

## COMPONENT: COUNTDOWN TIMER

### Drop Countdown
```html
<div class="countdown">
  <div class="countdown-unit">
    <span class="countdown-value">07</span>
    <span class="countdown-label">Days</span>
  </div>
  <div class="countdown-unit">
    <span class="countdown-value">14</span>
    <span class="countdown-label">Hours</span>
  </div>
  <div class="countdown-unit">
    <span class="countdown-value">32</span>
    <span class="countdown-label">Minutes</span>
  </div>
  <div class="countdown-unit">
    <span class="countdown-value">18</span>
    <span class="countdown-label">Seconds</span>
  </div>
</div>
```

```css
.countdown {
  display: flex;
  gap: var(--space-xl);
  justify-content: center;
}

.countdown-unit {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.countdown-value {
  font-family: var(--font-display);
  font-size: var(--text-h1);
  font-weight: var(--weight-black);
  letter-spacing: var(--tracking-tight);
  line-height: 1;
}

.countdown-label {
  font-size: var(--text-small);
  font-weight: var(--weight-medium);
  text-transform: uppercase;
  letter-spacing: var(--tracking-wide);
  color: var(--color-text-secondary);
  margin-top: var(--space-xs);
}
```

---

## COMPONENT: CART DRAWER

### Cart Slide-In
```html
<aside class="cart-drawer" data-state="closed">
  <div class="cart-header">
    <h2 class="cart-title">Your Cart</h2>
    <button class="cart-close">×</button>
  </div>
  
  <div class="cart-items">
    <article class="cart-item">
      <img src="/product-thumb.jpg" alt="Apex Shorts" class="cart-item-image" />
      <div class="cart-item-info">
        <h3 class="cart-item-name">Apex Training Shorts</h3>
        <p class="cart-item-meta">Size: M</p>
        <div class="cart-item-actions">
          <div class="cart-item-qty">
            <button>−</button>
            <span>1</span>
            <button>+</button>
          </div>
          <button class="cart-item-remove">Remove</button>
        </div>
      </div>
      <p class="cart-item-price">$48</p>
    </article>
  </div>
  
  <div class="cart-footer">
    <div class="cart-totals">
      <div class="cart-total-row">
        <span>Subtotal</span>
        <span>$80</span>
      </div>
      <div class="cart-total-row">
        <span>Shipping</span>
        <span>Calculated at checkout</span>
      </div>
      <div class="cart-total-row cart-total-final">
        <span>Total</span>
        <span>$80</span>
      </div>
    </div>
    <button class="btn btn-primary btn-full">Checkout</button>
  </div>
</aside>
```

```css
.cart-drawer {
  position: fixed;
  top: 0;
  right: 0;
  width: 100%;
  max-width: 480px;
  height: 100%;
  background: var(--color-bg-primary);
  box-shadow: var(--shadow-xl);
  z-index: 300;
  display: flex;
  flex-direction: column;
  transform: translateX(100%);
  transition: transform var(--duration-standard) var(--ease-power);
}

.cart-drawer[data-state="open"] {
  transform: translateX(0);
}

.cart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--space-xl);
  border-bottom: 1px solid var(--color-border-light);
}

.cart-title {
  font-family: var(--font-display);
  font-size: var(--text-h3);
  font-weight: var(--weight-black);
  letter-spacing: var(--tracking-tight);
}

.cart-close {
  font-size: 2rem;
  background: none;
  border: none;
  cursor: pointer;
  color: var(--color-text-secondary);
}

.cart-items {
  flex: 1;
  overflow-y: auto;
  padding: var(--space-xl);
}

.cart-item {
  display: flex;
  gap: var(--space-md);
  margin-bottom: var(--space-xl);
}

.cart-item-image {
  width: 80px;
  height: 100px;
  object-fit: cover;
  background: var(--color-bg-secondary);
}

.cart-item-info {
  flex: 1;
}

.cart-item-name {
  font-size: var(--text-body);
  font-weight: var(--weight-semibold);
  margin-bottom: var(--space-xs);
}

.cart-item-meta {
  font-size: var(--text-small);
  color: var(--color-text-secondary);
  margin-bottom: var(--space-sm);
}

.cart-item-qty {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  border: 1px solid var(--color-border-light);
  padding: var(--space-xs);
  width: fit-content;
}

.cart-item-qty button {
  background: none;
  border: none;
  cursor: pointer;
  padding: var(--space-xs);
}

.cart-item-price {
  font-weight: var(--weight-semibold);
}

.cart-footer {
  padding: var(--space-xl);
  border-top: 1px solid var(--color-border-light);
}

.cart-totals {
  margin-bottom: var(--space-lg);
}

.cart-total-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: var(--space-sm);
  font-size: var(--text-body);
}

.cart-total-final {
  font-weight: var(--weight-bold);
  font-size: var(--text-h3);
  margin-top: var(--space-md);
  padding-top: var(--space-md);
  border-top: 1px solid var(--color-border-light);
}

.btn-full {
  width: 100%;
}
```

---

## COMPONENT: FOOTER

### Site Footer
```html
<footer class="footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-col">
        <h3 class="footer-title">Shop</h3>
        <ul class="footer-links">
          <li><a href="/collections/shorts">Shorts</a></li>
          <li><a href="/collections/joggers">Joggers</a></li>
          <li><a href="/collections/tops">Tops</a></li>
          <li><a href="/collections/accessories">Accessories</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h3 class="footer-title">Company</h3>
        <ul class="footer-links">
          <li><a href="/about">About</a></li>
          <li><a href="/athletes">Athletes</a></li>
          <li><a href="/drops">Drops</a></li>
          <li><a href="/contact">Contact</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h3 class="footer-title">Support</h3>
        <ul class="footer-links">
          <li><a href="/faq">FAQ</a></li>
          <li><a href="/shipping">Shipping</a></li>
          <li><a href="/returns">Returns</a></li>
          <li><a href="/sizing">Sizing Guide</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h3 class="footer-title">Connect</h3>
        <ul class="footer-links">
          <li><a href="#">Instagram</a></li>
          <li><a href="#">Twitter</a></li>
          <li><a href="#">TikTok</a></li>
        </ul>
      </div>
    </div>
    
    <div class="footer-bottom">
      <p class="footer-copyright">© 2026 VSRL. Vision. Strength. Respect. Loyalty.</p>
      <div class="footer-legal">
        <a href="/privacy">Privacy</a>
        <a href="/terms">Terms</a>
      </div>
    </div>
  </div>
</footer>
```

```css
.footer {
  background: var(--color-bg-secondary);
  padding: var(--space-5xl) 0 var(--space-xl);
  margin-top: var(--space-5xl);
}

.footer-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-2xl);
  margin-bottom: var(--space-3xl);
}

.footer-title {
  font-family: var(--font-display);
  font-size: var(--text-body);
  font-weight: var(--weight-bold);
  letter-spacing: var(--tracking-wide);
  text-transform: uppercase;
  margin-bottom: var(--space-md);
}

.footer-links {
  list-style: none;
}

.footer-links li {
  margin-bottom: var(--space-sm);
}

.footer-links a {
  color: var(--color-text-secondary);
  text-decoration: none;
  font-size: var(--text-body);
  transition: color var(--duration-micro) var(--ease-surgical);
}

.footer-links a:hover {
  color: var(--color-text-primary);
}

.footer-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: var(--space-xl);
  border-top: 1px solid var(--color-border-light);
}

.footer-copyright {
  font-size: var(--text-small);
  color: var(--color-text-secondary);
}

.footer-legal {
  display: flex;
  gap: var(--space-lg);
}

.footer-legal a {
  font-size: var(--text-small);
  color: var(--color-text-secondary);
  text-decoration: none;
}

@media (max-width: 767px) {
  .footer-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .footer-bottom {
    flex-direction: column;
    gap: var(--space-md);
    text-align: center;
  }
}
```

---

## RESPONSIVE BREAKPOINTS

```css
/* Mobile First Approach */

/* Base: 320px - 767px (Mobile) */
.container {
  padding-inline: var(--space-lg);
}

/* Tablet: 768px - 1023px */
@media (min-width: 768px) {
  .container {
    padding-inline: var(--space-2xl);
  }
  
  .grid-mobile-2 {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* Desktop: 1024px+ */
@media (min-width: 1024px) {
  .container {
    padding-inline: var(--space-3xl);
  }
  
  .grid-desktop-4 {
    grid-template-columns: repeat(4, 1fr);
  }
}

/* XL: 1440px+ */
@media (min-width: 1440px) {
  .container {
    padding-inline: var(--space-4xl);
  }
}
```

---

## UTILITY CLASSES

```css
/* Spacing */
.mt-sm { margin-top: var(--space-sm); }
.mt-md { margin-top: var(--space-md); }
.mt-lg { margin-top: var(--space-lg); }
.mt-xl { margin-top: var(--space-xl); }
.mt-2xl { margin-top: var(--space-2xl); }

.mb-sm { margin-bottom: var(--space-sm); }
.mb-md { margin-bottom: var(--space-md); }
.mb-lg { margin-bottom: var(--space-lg); }
.mb-xl { margin-bottom: var(--space-xl); }
.mb-2xl { margin-bottom: var(--space-2xl); }

/* Text Alignment */
.text-left { text-align: left; }
.text-center { text-align: center; }
.text-right { text-align: right; }

/* Display */
.block { display: block; }
.inline-block { display: inline-block; }
.flex { display: flex; }
.grid { display: grid; }
.hidden { display: none; }

/* Flex Utilities */
.flex-center {
  display: flex;
  align-items: center;
  justify-content: center;
}

.flex-between {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

/* Text Transform */
.uppercase { text-transform: uppercase; }
.capitalize { text-transform: capitalize; }

/* Visibility */
.visible-mobile { display: block; }
.visible-desktop { display: none; }

@media (min-width: 1024px) {
  .visible-mobile { display: none; }
  .visible-desktop { display: block; }
}
```

---

## FORM ELEMENTS

### Input Field
```html
<div class="form-group">
  <label for="email" class="form-label">Email</label>
  <input 
    type="email" 
    id="email" 
    class="form-input" 
    placeholder="you@example.com"
  />
  <p class="form-error">Please enter a valid email</p>
</div>
```

```css
.form-group {
  margin-bottom: var(--space-lg);
}

.form-label {
  display: block;
  font-size: var(--text-small);
  font-weight: var(--weight-semibold);
  text-transform: uppercase;
  letter-spacing: var(--tracking-wide);
  margin-bottom: var(--space-xs);
}

.form-input {
  width: 100%;
  padding: var(--space-md) var(--space-lg);
  border: 2px solid var(--color-border-light);
  background: var(--color-bg-primary);
  font-size: var(--text-body);
  font-family: var(--font-body);
  border-radius: var(--radius-sm);
  transition: border-color var(--duration-micro) var(--ease-surgical);
}

.form-input:focus {
  outline: none;
  border-color: var(--color-text-primary);
}

.form-input.error {
  border-color: var(--color-error);
}

.form-error {
  display: none;
  font-size: var(--text-small);
  color: var(--color-error);
  margin-top: var(--space-xs);
}

.form-input.error + .form-error {
  display: block;
}

/* Select Dropdown */
.form-select {
  appearance: none;
  background-image: url("data:image/svg+xml,..."); /* Custom arrow */
  background-repeat: no-repeat;
  background-position: right var(--space-md) center;
  padding-right: var(--space-2xl);
}
```

---

## LOADING STATES

### Skeleton Loader
```html
<div class="skeleton skeleton-text"></div>
<div class="skeleton skeleton-image"></div>
```

```css
.skeleton {
  background: linear-gradient(
    90deg,
    var(--color-bg-secondary) 25%,
    var(--color-divider) 50%,
    var(--color-bg-secondary) 75%
  );
  background-size: 200% 100%;
  animation: skeleton-loading 1.5s infinite;
  border-radius: var(--radius-sm);
}

.skeleton-text {
  height: 1rem;
  margin-bottom: var(--space-sm);
}

.skeleton-image {
  aspect-ratio: 3 / 4;
  width: 100%;
}

@keyframes skeleton-loading {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}
```

---

## ACCESSIBILITY FEATURES

### Focus Visible
```css
*:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 4px;
}

/* Remove outline for mouse users */
*:focus:not(:focus-visible) {
  outline: none;
}
```

### Skip to Content
```html
<a href="#main-content" class="skip-link">Skip to content</a>
```

```css
.skip-link {
  position: absolute;
  top: -100px;
  left: 0;
  padding: var(--space-md);
  background: var(--color-text-primary);
  color: var(--color-bg-primary);
  z-index: 9999;
}

.skip-link:focus {
  top: 0;
}
```

### Reduced Motion
```css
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

---

## PRINT STYLES

```css
@media print {
  .header,
  .footer,
  .cart-drawer,
  .menu-overlay,
  .btn {
    display: none;
  }
  
  body {
    background: white;
    color: black;
  }
  
  a {
    text-decoration: underline;
  }
}
```

---

**Component library complete.** Ready to implement motion patterns and build pages.
