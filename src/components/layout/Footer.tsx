import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t border-border-light mt-5xl">
      <div className="container py-5xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12 mb-5xl">
          <div>
            <h3 className="text-xs font-medium uppercase tracking-widest mb-4">
              Shop
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/collections/shorts"
                  className="text-sm text-text-secondary hover:text-text-primary transition-colors duration-standard"
                >
                  Shorts
                </Link>
              </li>
              <li>
                <Link
                  href="/collections/joggers"
                  className="text-sm text-text-secondary hover:text-text-primary transition-colors duration-standard"
                >
                  Joggers
                </Link>
              </li>
              <li>
                <Link
                  href="/collections/tops"
                  className="text-sm text-text-secondary hover:text-text-primary transition-colors duration-standard"
                >
                  Tops
                </Link>
              </li>
              <li>
                <Link
                  href="/collections/accessories"
                  className="text-sm text-text-secondary hover:text-text-primary transition-colors duration-standard"
                >
                  Accessories
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-medium uppercase tracking-widest mb-4">
              Company
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/about"
                  className="text-sm text-text-secondary hover:text-text-primary transition-colors duration-standard"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/sale"
                  className="text-sm text-text-secondary hover:text-text-primary transition-colors duration-standard"
                >
                  Sale
                </Link>
              </li>
              <li>
                <Link
                  href="/drops"
                  className="text-sm text-text-secondary hover:text-text-primary transition-colors duration-standard"
                >
                  Drops
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-sm text-text-secondary hover:text-text-primary transition-colors duration-standard"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-medium uppercase tracking-widest mb-4">
              Support
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/faq"
                  className="text-sm text-text-secondary hover:text-text-primary transition-colors duration-standard"
                >
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  href="/shipping"
                  className="text-sm text-text-secondary hover:text-text-primary transition-colors duration-standard"
                >
                  Shipping
                </Link>
              </li>
              <li>
                <Link
                  href="/returns"
                  className="text-sm text-text-secondary hover:text-text-primary transition-colors duration-standard"
                >
                  Returns
                </Link>
              </li>
              <li>
                <Link
                  href="/sizing"
                  className="text-sm text-text-secondary hover:text-text-primary transition-colors duration-standard"
                >
                  Sizing Guide
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-medium uppercase tracking-widest mb-4">
              Connect
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-text-secondary hover:text-text-primary transition-colors duration-standard"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-text-secondary hover:text-text-primary transition-colors duration-standard"
                >
                  Twitter
                </a>
              </li>
              <li>
                <a
                  href="https://tiktok.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-text-secondary hover:text-text-primary transition-colors duration-standard"
                >
                  TikTok
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t border-border-divider">
          <p className="text-xs text-text-muted">
            © 2026 VSRL. Vision. Strength. Respect. Loyalty.
          </p>
          <div className="flex gap-6 text-xs text-text-muted">
            <Link href="/privacy" className="hover:text-text-primary transition-colors duration-standard">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-text-primary transition-colors duration-standard">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
