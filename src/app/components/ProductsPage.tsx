import React from 'react';
import ProductCard from './ProductCard';
import { Product } from '@/app/types';

interface ProductsPageProps {
  allProducts: Product[];
  selectedCategory: string;
  sortBy: string;
  setSortBy: (sort: string) => void;
  setSelectedCategory: (category: string) => void;
  productCategories: string[];
  getFilteredProducts: () => Product[];
  renderStars: (rating: number) => JSX.Element;
  viewProduct: (product: Product) => void;
  addToCart: () => void;
}

const ProductsPage: React.FC<ProductsPageProps> = ({
  allProducts,
  selectedCategory,
  sortBy,
  setSortBy,
  setSelectedCategory,
  productCategories,
  getFilteredProducts,
  renderStars,
  viewProduct,
  addToCart
}) => {
  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Our Products</h1>
          <p className="text-gray-600 text-lg">
            Discover our complete collection of premium phone accessories and tech gadgets
          </p>
        </div>

        <div className="mb-8 flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
            {productCategories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full font-medium transition ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <span className="text-gray-700 font-medium">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="name">Name</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Rating</option>
            </select>
          </div>
        </div>

        <p className="text-gray-600 mb-6">Showing {getFilteredProducts().length} products</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {getFilteredProducts().map((product) => (
            <ProductCard 
              key={product.id}
              product={product}
              renderStars={renderStars}
              onViewProduct={viewProduct}
              onAddToCart={addToCart}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;