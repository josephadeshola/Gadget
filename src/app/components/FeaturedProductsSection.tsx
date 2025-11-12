import React from 'react';
import { ChevronRight } from 'lucide-react';
import ProductCard from './ProductCard';
import { Product } from '@/app/types';

interface FeaturedProductsSectionProps {
  products: Product[];
  renderStars: (rating: number) => JSX.Element;
  viewProduct: (product: Product) => void;
  addToCart: () => void;
  setCurrentPage: (page: string) => void;
  setSelectedCategory: (category: string) => void;
}

const FeaturedProductsSection: React.FC<FeaturedProductsSectionProps> = ({
  products,
  renderStars,
  viewProduct,
  addToCart,
  setCurrentPage,
  setSelectedCategory
}) => {
  return (
    <section id="products" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Products</h2>
          <p className="text-gray-600 text-lg">
            Discover our most popular and highly-rated tech accessories
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {products.map((product) => (
            <ProductCard 
              key={product.id}
              product={product}
              renderStars={renderStars}
              onViewProduct={viewProduct}
              onAddToCart={addToCart}
            />
          ))}
        </div>
        <div className="text-center">
          <button 
            onClick={() => { setCurrentPage('products'); setSelectedCategory('All Products'); }} 
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold transition inline-flex items-center gap-2"
          >
            View All Products <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProductsSection;