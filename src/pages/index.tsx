import Head from 'next/head';
import { Hero } from '@/components/sections/Hero';
import { FeaturedProducts } from '@/components/sections/FeaturedProducts';
import { WaitlistForm } from '@/components/ui/WaitlistForm';
import { RevealSection } from '@/components/animations/RevealSection';
import { motion } from 'framer-motion';

export default function Home() {
  // Mock data - in production, fetch from CMS/API
  const featuredProducts = [
    {
      id: '1',
      name: 'Apex Training Shorts',
      price: 48,
      image: '/images/products/shorts-1.jpg',
      slug: 'apex-training-shorts',
      badge: 'new' as const,
    },
    {
      id: '2',
      name: 'Velocity Joggers',
      price: 68,
      image: '/images/products/joggers-1.jpg',
      slug: 'velocity-joggers',
    },
    {
      id: '3',
      name: 'Iron Tank',
      price: 32,
      image: '/images/products/tank-1.jpg',
      slug: 'iron-tank',
    },
    {
      id: '4',
      name: 'Titan Hoodie',
      price: 78,
      image: '/images/products/hoodie-1.jpg',
      slug: 'titan-hoodie',
      badge: 'sold-out' as const,
    },
  ];

  return (
    <>
      <Head>
        <title>VSRL — Vision. Strength. Respect. Loyalty.</title>
        <meta
          name="description"
          content="Premium gym streetwear for those who train hard. Built for the elite."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* Hero Section */}
      <Hero
        title="STREETWEAR<br>FOR THOSE WHO TRAIN HARD"
        subtitle="VSRL SS26 · DROPS 01.20"
        ctaText="NEW DROP VII + RESTOCK"
        ctaHref="/drops"
        backgroundImage="/images/hero/hero-bg.jpg"
        secondaryLinks={[
          { label: 'Shop Tees', href: '/collections/tees' },
          { label: 'Shop Bottoms', href: '/collections/bottoms' },
          { label: 'Shop Accessories', href: '/collections/accessories' },
        ]}
      />

      {/* Manifesto Strip */}
      <div className="py-5 overflow-hidden border-y border-border-light bg-bg-secondary">
        <motion.div
          className="flex gap-16 whitespace-nowrap"
          animate={{ x: [0, -1000] }}
          transition={{
            duration: 35,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          {[...Array(8)].map((_, i) => (
            <div key={i} className="flex gap-16 items-center font-display text-xs font-medium tracking-[0.15em] uppercase text-text-secondary">
              <span>Vision</span>
              <span className="text-border-medium">·</span>
              <span>Strength</span>
              <span className="text-border-medium">·</span>
              <span>Respect</span>
              <span className="text-border-medium">·</span>
              <span>Loyalty</span>
              <span className="text-border-medium">·</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Featured Products */}
      <FeaturedProducts products={featuredProducts} />

      {/* Sale CTA */}
      <RevealSection>
        <section className="py-5xl border-t border-border-light bg-bg-secondary">
          <div className="container">
            <div className="text-center py-20 md:py-28 px-6 max-w-3xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="text-xs font-medium tracking-[0.12em] uppercase text-text-secondary mb-5">
                  Limited Time
                </p>
                <h2 className="font-display text-h1 font-semibold tracking-tight mb-5">
                  End of Season Sale
                </h2>
                <p className="text-body text-text-secondary mb-10 max-w-md mx-auto">
                  Up to 25% off select styles. Final sizes available.
                </p>
                <a
                  href="/sale"
                  className="inline-flex items-center px-10 py-4 border border-text-primary text-xs font-medium tracking-widest uppercase transition-all duration-standard hover:bg-text-primary hover:text-text-inverse active:scale-[0.98]"
                >
                  Shop Sale
                </a>
              </motion.div>
            </div>
          </div>
        </section>
      </RevealSection>

      {/* Waitlist Section */}
      <div id="waitlist">
        <WaitlistForm />
      </div>

      {/* Brand Story */}
      <RevealSection>
        <section className="py-5xl text-center border-t border-border-light">
          <div className="container max-w-2xl px-6">
            <h2 className="font-display text-h2 font-semibold tracking-tight mb-6">
              Built Different
            </h2>
            <p className="text-body text-text-secondary leading-relaxed mb-12">
              VSRL stands for Vision, Strength, Respect, and Loyalty. Every piece is
              designed for athletes who demand more from their gear and themselves.
            </p>
            <a
              href="/about"
              className="inline-flex items-center px-10 py-4 border border-text-primary text-xs font-medium tracking-widest uppercase transition-all duration-standard hover:bg-text-primary hover:text-text-inverse active:scale-[0.98]"
            >
              Our Story
            </a>
          </div>
        </section>
      </RevealSection>

      {/* Sticky Waitlist (Mobile) */}
      <WaitlistForm variant="sticky" />
    </>
  );
}
