import Head from 'next/head';
import { ProductCard } from '@/components/ui/ProductCard';
import { StaggerGrid, StaggerItem } from '@/components/animations/StaggerGrid';
import { RevealSection } from '@/components/animations/RevealSection';
import { motion } from 'framer-motion';

export default function SalePage() {
  // Mock sale products - replace with real data
  const saleProducts = [
    {
      id: '1',
      name: 'Apex Training Shorts',
      price: 36,
      originalPrice: 48,
      image: '/products/shorts-1.jpg',
      slug: 'apex-training-shorts',
      badge: 'new' as const,
      discount: 25,
    },
    {
      id: '2',
      name: 'Velocity Joggers',
      price: 51,
      originalPrice: 68,
      image: '/products/joggers-1.jpg',
      slug: 'velocity-joggers',
      discount: 25,
    },
    {
      id: '3',
      name: 'Iron Tank',
      price: 24,
      originalPrice: 32,
      image: '/products/tank-1.jpg',
      slug: 'iron-tank',
      discount: 25,
    },
    {
      id: '4',
      name: 'Titan Hoodie',
      price: 59,
      originalPrice: 78,
      image: '/products/hoodie-1.jpg',
      slug: 'titan-hoodie',
      discount: 24,
    },
    {
      id: '5',
      name: 'Power Shorts',
      price: 34,
      originalPrice: 45,
      image: '/products/shorts-2.jpg',
      slug: 'power-shorts',
      discount: 24,
    },
    {
      id: '6',
      name: 'Elite Training Shorts',
      price: 39,
      originalPrice: 52,
      image: '/products/shorts-3.jpg',
      slug: 'elite-training-shorts',
      discount: 25,
    },
  ];

  return (
    <>
      <Head>
        <title>Sale — VSRL</title>
        <meta name="description" content="Premium gear at unbeatable prices. Limited time only." />
      </Head>

      <div className="min-h-screen">
        {/* Hero Section */}
        <section className="relative py-20 md:py-32 border-b border-border-light">
          <div className="container">
            <motion.div
              className="text-center max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="text-xs font-normal tracking-wider uppercase text-text-secondary mb-6">
                Limited Time
              </p>

              <h1 className="font-display text-display font-light tracking-tight leading-tight mb-6">
                Sale
              </h1>

              <p className="text-sm text-text-secondary font-light mb-8 leading-relaxed">
                Up to 25% off select styles
              </p>

              <a
                href="#products"
                className="inline-block px-8 py-3 border border-text-primary text-xs font-normal tracking-wider uppercase transition-all duration-300 hover:bg-text-primary hover:text-bg-primary"
              >
                Shop Sale
              </a>
            </motion.div>
          </div>
        </section>

        {/* Sale Products Grid */}
        <section id="products" className="py-16 md:py-24">
          <div className="container">
            <RevealSection>
              <div className="text-center mb-12">
                <h2 className="font-display text-h2 font-light tracking-wide mb-4">
                  Sale
                </h2>
                <p className="text-text-secondary text-xs font-light tracking-wider">
                  {saleProducts.length} Products
                </p>
              </div>
            </RevealSection>

            <StaggerGrid className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
              {saleProducts.map((product) => (
                <StaggerItem key={product.id}>
                  <SaleProductCard {...product} />
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </section>

      </div>
    </>
  );
}

// Sale Product Card Component
function SaleProductCard({
  id,
  name,
  price,
  originalPrice,
  image,
  slug,
  badge,
  discount,
}: {
  id: string;
  name: string;
  price: number;
  originalPrice: number;
  image: string;
  slug: string;
  badge?: 'new' | 'sold-out' | 'dropping-soon';
  discount: number;
}) {
  return (
    <motion.article
      className="relative group"
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
    >
      <a href={`/products/${slug}`} className="block">
          <div className="relative aspect-[3/4] overflow-hidden bg-bg-tertiary mb-4">
            <div className="w-full h-full bg-bg-tertiary flex items-center justify-center">
              <span className="text-text-muted text-xs font-light tracking-wider">PRODUCT</span>
            </div>

            {badge && (
              <div className="absolute top-3 left-3 px-2 py-1 bg-bg-primary text-text-primary text-micro font-normal uppercase tracking-wider border border-border-light">
                {badge === 'new' ? 'New' : badge === 'sold-out' ? 'Sold Out' : 'Coming Soon'}
              </div>
            )}
          </div>

          <div className="space-y-1">
            <h3 className="text-xs font-normal tracking-wide">{name}</h3>
            <div className="flex items-center gap-2">
              <span className="text-xs font-normal">${price}</span>
              <span className="text-xs text-text-muted line-through">${originalPrice}</span>
            </div>
          </div>
      </a>
    </motion.article>
  );
}
