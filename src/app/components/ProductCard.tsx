import React from 'react';
import { Product } from '@/app/types';

interface ProductCardProps {
  product: Product;
  renderStars: (rating: number) => JSX.Element;
  onViewProduct: (product: Product) => void;
  onAddToCart: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({
  product,
  renderStars,
  onViewProduct,
  onAddToCart
}) => {
  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer">
      <div className="relative" onClick={() => onViewProduct(product)}>
        {product.discount && (
          <div className="absolute top-3 left-3 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold z-10">
            {product.discount}
          </div>
        )}
        <div className="relative h-64 bg-gray-100">
          <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
        </div>
      </div>
      
      <div className="p-6">
        <h3 
          className="text-lg font-semibold text-gray-900 mb-2 cursor-pointer hover:text-blue-600" 
          onClick={() => onViewProduct(product)}
        >
          {product.name}
        </h3>
        <div className="flex items-center gap-2 mb-3">
          {renderStars(product.rating)}
          <span className="text-sm text-gray-500">({product.reviews})</span>
        </div>
        <div className="flex items-center gap-2 mb-4">
          <span className="text-2xl font-bold text-blue-600">${product.price}</span>
          <span className="text-sm text-gray-400 line-through">${product.originalPrice}</span>
        </div>
        <button 
          onClick={onAddToCart} 
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;