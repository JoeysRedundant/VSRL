import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cartCount] = useState(2); // This would come from cart state

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-bg-primary/95 backdrop-blur-lg border-b border-border-light">
        <div className="container">
          <nav className="flex items-center justify-between h-[72px]">
            {/* Mobile Menu Button */}
            <button
              className="lg:hidden w-10 h-10 flex items-center justify-center -ml-2 text-text-primary hover:text-text-secondary transition-colors duration-standard"
              onClick={() => setIsMenuOpen(true)}
              aria-label="Open menu"
            >
              <svg width="20" height="16" viewBox="0 0 20 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <line y1="1" x2="20" y2="1" stroke="currentColor" strokeWidth="1.5"/>
                <line y1="8" x2="20" y2="8" stroke="currentColor" strokeWidth="1.5"/>
                <line y1="15" x2="20" y2="15" stroke="currentColor" strokeWidth="1.5"/>
              </svg>
            </button>

            {/* Logo */}
            <Link
              href="/"
              className="font-display text-[17px] font-semibold tracking-[0.08em] uppercase hover:text-text-secondary transition-colors duration-standard"
            >
              VSRL
            </Link>

            {/* Desktop Nav Links */}
            <ul className="hidden lg:flex gap-8 items-center">
              <li>
                <Link
                  href="/collections/shorts"
                  className="text-xs font-medium tracking-widest uppercase transition-colors duration-standard hover:text-text-secondary"
                >
                  Shop
                </Link>
              </li>
              <li>
                <Link
                  href="/drops"
                  className="text-xs font-medium tracking-widest uppercase transition-colors duration-standard hover:text-text-secondary"
                >
                  Drops
                </Link>
              </li>
              <li>
                <Link
                  href="/sale"
                  className="text-xs font-medium tracking-widest uppercase transition-colors duration-standard hover:text-text-secondary"
                >
                  Sale
                </Link>
              </li>
            </ul>

            {/* Cart Button */}
            <button
              className="relative flex items-center gap-1.5 text-xs font-medium tracking-widest uppercase transition-colors duration-standard hover:text-text-secondary"
              aria-label="Cart"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="opacity-80">
                <path d="M3 3H5L5.4 5M7 13H17L21 5H5.4M7 13L5.4 5M7 13L4.707 15.293C4.077 15.923 4.523 17 5.414 17H17M17 17C15.895 17 15 17.895 15 19C15 20.105 15.895 21 17 21C18.105 21 19 20.105 19 19C19 17.895 18.105 17 17 17ZM9 19C9 20.105 8.105 21 7 21C5.895 21 5 20.105 5 19C5 17.895 5.895 17 7 17C8.105 17 9 17.895 9 19Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span className="hidden sm:inline">{cartCount}</span>
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-text-primary text-text-inverse text-[10px] font-semibold flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </button>
          </nav>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <MenuOverlay isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </>
  );
}

interface MenuOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

function MenuOverlay({ isOpen, onClose }: MenuOverlayProps) {
  const links = [
    { label: 'Shop', href: '/collections/shorts' },
    { label: 'Drops', href: '/drops' },
    { label: 'Sale', href: '/sale' },
    { label: 'About', href: '/about' },
  ];

  const overlayVariants = {
    closed: { y: '-100%' },
    open: {
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  const linksVariants = {
    closed: { opacity: 0, y: 20 },
    open: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.3 + i * 0.1,
        duration: 0.4,
        ease: [0.16, 1, 0.3, 1],
      },
    }),
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[200] bg-bg-primary flex flex-col items-center justify-center"
          variants={overlayVariants}
          initial="closed"
          animate="open"
          exit="closed"
        >
          <button
            className="absolute top-6 right-6 w-12 h-12 flex items-center justify-center text-text-secondary hover:text-text-primary transition-colors duration-standard"
            onClick={onClose}
            aria-label="Close menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <line x1="6" y1="6" x2="18" y2="18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              <line x1="18" y1="6" x2="6" y2="18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>

          <nav className="flex flex-col gap-8">
            {links.map((link, i) => (
              <motion.div key={link.label} custom={i} variants={linksVariants}>
                <Link
                  href={link.href}
                  className="font-display text-h1 font-medium tracking-tight hover:text-text-secondary transition-colors duration-standard"
                  onClick={onClose}
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
          </nav>

          <motion.div
            className="absolute bottom-12 flex gap-6 text-sm text-text-secondary"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <Link href="#" className="hover:text-text-primary transition-colors duration-standard">
              Instagram
            </Link>
            <Link href="#" className="hover:text-text-primary transition-colors duration-standard">
              Twitter
            </Link>
            <Link href="/contact" className="hover:text-text-primary transition-colors duration-standard">
              Contact
            </Link>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
