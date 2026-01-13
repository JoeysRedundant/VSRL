import { ProductCard } from '@/components/ui/ProductCard';
import { StaggerGrid, StaggerItem } from '@/components/animations/StaggerGrid';
import { RevealSection } from '@/components/animations/RevealSection';

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  slug: string;
  badge?: 'new' | 'sold-out' | 'dropping-soon';
}

interface FeaturedProductsProps {
  products: Product[];
}

export function FeaturedProducts({ products }: FeaturedProductsProps) {
  return (
    <section className="py-5xl bg-bg-primary">
      <div className="container">
        <RevealSection>
          <div className="text-center mb-16">
            <h2 className="font-display text-h2 font-medium tracking-tight mb-3">
              Featured
            </h2>
            <p className="text-sm text-text-secondary max-w-md mx-auto">
              Essential pieces designed for performance and style
            </p>
          </div>
        </RevealSection>

        <StaggerGrid className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
          {products.map((product) => (
            <StaggerItem key={product.id}>
              <ProductCard {...product} />
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
