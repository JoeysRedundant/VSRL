import Head from 'next/head';
import { useState } from 'react';
import { ProductCard } from '@/components/ui/ProductCard';
import { StaggerGrid, StaggerItem } from '@/components/animations/StaggerGrid';
import { RevealSection } from '@/components/animations/RevealSection';

export default function CollectionPage() {
  const [filter, setFilter] = useState<'all' | 'in-stock' | 'drops'>('all');

  // Mock data - in production, fetch based on slug
  const collection = {
    name: 'Training Shorts',
    slug: 'shorts',
    description: 'Built for high-volume training. Won\'t ride up, won\'t slow you down.',
  };

  const allProducts = [
    {
      id: '1',
      name: 'Apex Training Shorts',
      price: 48,
      image: '/products/shorts-1.jpg',
      slug: 'apex-training-shorts',
      badge: 'new' as const,
    },
    {
      id: '2',
      name: 'Power Shorts',
      price: 45,
      image: '/products/shorts-2.jpg',
      slug: 'power-shorts',
    },
    {
      id: '3',
      name: 'Elite Training Shorts',
      price: 52,
      image: '/products/shorts-3.jpg',
      slug: 'elite-training-shorts',
      badge: 'sold-out' as const,
    },
    {
      id: '4',
      name: 'Velocity Shorts',
      price: 48,
      image: '/products/shorts-4.jpg',
      slug: 'velocity-shorts',
    },
    {
      id: '5',
      name: 'Warrior Shorts',
      price: 55,
      image: '/products/shorts-5.jpg',
      slug: 'warrior-shorts',
      badge: 'dropping-soon' as const,
    },
    {
      id: '6',
      name: 'Iron Shorts',
      price: 48,
      image: '/products/shorts-6.jpg',
      slug: 'iron-shorts',
    },
  ];

  const filteredProducts = allProducts.filter((product) => {
    if (filter === 'all') return true;
    if (filter === 'in-stock') return product.badge !== 'sold-out';
    if (filter === 'drops') return product.badge === 'dropping-soon';
    return true;
  });

  return (
    <>
      <Head>
        <title>{collection.name} — VSRL</title>
        <meta name="description" content={collection.description} />
      </Head>

      <div className="min-h-screen py-5xl">
        <div className="container">
          {/* Collection Header */}
          <RevealSection>
            <div className="text-center mb-3xl">
              <h1 className="font-display text-h1 font-light tracking-wide mb-md">
                {collection.name}
              </h1>
              <p className="text-sm text-text-secondary max-w-xl mx-auto font-light leading-relaxed">
                {collection.description}
              </p>
            </div>
          </RevealSection>

          {/* Filter Bar */}
          <RevealSection>
            <div className="flex justify-center gap-4 mb-3xl border-b border-border-light pb-6">
              <button
                className={`text-xs font-normal tracking-wider uppercase transition-colors ${
                  filter === 'all'
                    ? 'text-text-primary'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
                onClick={() => setFilter('all')}
              >
                All
              </button>
              <button
                className={`text-xs font-normal tracking-wider uppercase transition-colors ${
                  filter === 'in-stock'
                    ? 'text-text-primary'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
                onClick={() => setFilter('in-stock')}
              >
                In Stock
              </button>
              <button
                className={`text-xs font-normal tracking-wider uppercase transition-colors ${
                  filter === 'drops'
                    ? 'text-text-primary'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
                onClick={() => setFilter('drops')}
              >
                Coming Soon
              </button>
            </div>
          </RevealSection>

          {/* Product Grid */}
          <StaggerGrid className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-xl">
            {filteredProducts.map((product) => (
              <StaggerItem key={product.id}>
                <ProductCard {...product} />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </div>
    </>
  );
}
