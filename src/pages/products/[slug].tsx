import Head from 'next/head';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { ProductCard } from '@/components/ui/ProductCard';
import { RevealSection } from '@/components/animations/RevealSection';

export default function ProductPage() {
  const [selectedSize, setSelectedSize] = useState('M');
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  // Mock data - in production, fetch based on slug
  const product = {
    name: 'Apex Training Shorts',
    price: 48,
    description:
      '4-way stretch performance fabric. Won\'t ride up during squats or deadlifts. Reinforced waistband. Quick-dry technology. Built for high-volume leg days.',
    images: [
      '/products/shorts-1.jpg',
      '/products/shorts-1-alt.jpg',
      '/products/shorts-1-detail.jpg',
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    inStock: true,
    details: [
      { label: 'Fabric', value: '92% Polyester / 8% Spandex' },
      { label: 'Fit', value: 'Athletic, true to size' },
      { label: 'Length', value: '7" inseam' },
      { label: 'Care', value: 'Machine wash cold, hang dry' },
    ],
  };

  const recommendedProducts = [
    {
      id: '1',
      name: 'Velocity Joggers',
      price: 68,
      image: '/products/joggers-1.jpg',
      slug: 'velocity-joggers',
    },
    {
      id: '2',
      name: 'Iron Tank',
      price: 32,
      image: '/products/tank-1.jpg',
      slug: 'iron-tank',
    },
    {
      id: '3',
      name: 'Titan Hoodie',
      price: 78,
      image: '/products/hoodie-1.jpg',
      slug: 'titan-hoodie',
    },
  ];

  return (
    <>
      <Head>
        <title>{product.name} — VSRL</title>
        <meta name="description" content={product.description} />
      </Head>

      <div className="min-h-screen py-5xl">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-3xl mb-5xl">
            {/* Product Images */}
            <div>
              <motion.div
                className="relative aspect-[3/4] mb-md overflow-hidden bg-bg-secondary rounded-sm"
                key={selectedImage}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                <div className="w-full h-full bg-gradient-to-br from-bg-tertiary to-bg-secondary flex items-center justify-center">
                  <span className="text-text-muted text-sm font-medium">Product Image {selectedImage + 1}</span>
                </div>
              </motion.div>

              <div className="flex gap-md">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    className={`relative aspect-square w-20 overflow-hidden border-2 transition-colors rounded-sm ${
                      selectedImage === index
                        ? 'border-accent'
                        : 'border-border-light'
                    }`}
                    onClick={() => setSelectedImage(index)}
                  >
                    <div className="w-full h-full bg-gradient-to-br from-bg-tertiary to-bg-secondary flex items-center justify-center">
                      <span className="text-text-muted text-xs">{index + 1}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div>
              <h1 className="font-display text-h2 font-black tracking-tight uppercase mb-md">
                {product.name}
              </h1>

              <p className="text-h3 font-semibold mb-lg">${product.price}</p>

              <p className="text-body text-text-secondary leading-relaxed mb-2xl">
                {product.description}
              </p>

              {/* Size Selection */}
              <div className="mb-xl">
                <label className="block text-small font-semibold uppercase tracking-wide mb-md">
                  Size
                </label>
                <div className="flex gap-sm">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      className={`px-lg py-sm font-medium transition-colors ${
                        selectedSize === size
                          ? 'bg-text-primary text-bg-primary'
                          : 'bg-transparent text-text-primary border border-border-light hover:border-text-primary'
                      }`}
                      onClick={() => setSelectedSize(size)}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div className="mb-xl">
                <label className="block text-small font-semibold uppercase tracking-wide mb-md">
                  Quantity
                </label>
                <div className="flex items-center gap-md border border-border-light w-fit">
                  <button
                    className="px-md py-sm hover:bg-bg-secondary transition-colors"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  >
                    −
                  </button>
                  <span className="font-semibold w-8 text-center">{quantity}</span>
                  <button
                    className="px-md py-sm hover:bg-bg-secondary transition-colors"
                    onClick={() => setQuantity(quantity + 1)}
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Add to Cart */}
              <motion.button
                className="btn btn-primary w-full mb-md"
                whileTap={{ scale: 0.97 }}
                disabled={!product.inStock}
              >
                {product.inStock ? 'Add to Cart' : 'Sold Out'}
              </motion.button>

              {/* Product Details */}
              <div className="border-t border-border-light pt-xl mt-xl">
                <h3 className="text-small font-semibold uppercase tracking-wide mb-md">
                  Details
                </h3>
                <dl className="space-y-sm">
                  {product.details.map((detail) => (
                    <div key={detail.label} className="flex justify-between">
                      <dt className="text-body text-text-secondary">{detail.label}:</dt>
                      <dd className="text-body font-medium">{detail.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>

          {/* Recommended Products */}
          <RevealSection>
            <h2 className="font-display text-h2 font-black tracking-tight uppercase text-center mb-3xl">
              You Might Also Like
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-xl">
              {recommendedProducts.map((product) => (
                <ProductCard key={product.id} {...product} />
              ))}
            </div>
          </RevealSection>
        </div>
      </div>
    </>
  );
}
