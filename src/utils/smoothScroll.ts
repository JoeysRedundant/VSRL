// Enhanced smooth scroll utility
export function smoothScrollTo(element: HTMLElement, offset = 80) {
  const elementPosition = element.getBoundingClientRect().top;
  const offsetPosition = elementPosition + window.pageYOffset - offset;

  window.scrollTo({
    top: offsetPosition,
    behavior: 'smooth',
  });
}

// Lenis-style smooth scroll (can be implemented with Lenis library for production)
export function initSmoothScroll() {
  if (typeof window === 'undefined') return;

  // Simple momentum scroll effect
  let scrolling = false;
  let targetScroll = window.scrollY;

  window.addEventListener('wheel', (e) => {
    if (scrolling) return;
    targetScroll = window.scrollY + e.deltaY * 0.5;
  }, { passive: true });

  function animate() {
    const currentScroll = window.scrollY;
    const diff = targetScroll - currentScroll;

    if (Math.abs(diff) > 0.5) {
      window.scrollTo(0, currentScroll + diff * 0.08);
      scrolling = true;
    } else {
      scrolling = false;
    }

    requestAnimationFrame(animate);
  }

  // Uncomment to enable custom smooth scroll
  // animate();
}
