import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { useState } from 'react';

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  image: string;
  slug: string;
  badge?: 'new' | 'sold-out' | 'dropping-soon';
}

export function ProductCard({
  id,
  name,
  price,
  image,
  slug,
  badge,
}: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const isSoldOut = badge === 'sold-out';

  return (
    <motion.article
      className="relative group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link href={`/products/${slug}`} className="block">
        <div className="relative aspect-[3/4] overflow-hidden bg-bg-tertiary mb-3 border border-border-divider">
          <div className={`w-full h-full relative transition-all duration-smooth ease-power ${
            isHovered ? 'scale-[1.08]' : 'scale-100'
          } ${isSoldOut ? 'grayscale opacity-30' : ''}`}>
            <Image
              src={image}
              alt={name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
            />
          </div>

          {badge && (
            <div className={`absolute top-2.5 left-2.5 px-2.5 py-1.5 text-micro font-medium uppercase tracking-widest backdrop-blur-sm ${
              badge === 'new'
                ? 'bg-text-primary/95 text-text-inverse'
                : badge === 'sold-out'
                ? 'bg-bg-primary/95 text-text-primary border border-border-medium'
                : 'bg-bg-primary/95 text-text-primary border border-border-medium'
            }`}>
              {badge === 'new'
                ? 'New'
                : badge === 'sold-out'
                ? 'Sold Out'
                : 'Coming Soon'}
            </div>
          )}

          {!isSoldOut && (
            <motion.button
              className="absolute bottom-3 left-3 right-3 py-3 bg-text-primary text-text-inverse text-xs font-medium uppercase tracking-widest whitespace-nowrap"
              initial={{ y: 8, opacity: 0 }}
              animate={
                isHovered
                  ? { y: 0, opacity: 1 }
                  : { y: 8, opacity: 0 }
              }
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => {
                e.preventDefault();
                console.log('Quick add:', id);
              }}
            >
              Quick Add
            </motion.button>
          )}
        </div>

        <div className="space-y-1.5 px-0.5">
          <h3 className="text-sm font-normal tracking-tight leading-snug">{name}</h3>
          <p className="text-xs font-medium text-text-secondary">${price}</p>
        </div>
      </Link>
    </motion.article>
  );
}
