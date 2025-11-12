import React from 'react';
import { ShoppingCart, Check, Truck, Minus, Plus, Heart } from 'lucide-react';
import { Product } from '@/app/types';

interface ProductDetailPageProps {
  selectedProduct: Product;
  selectedImage: number;
  setSelectedImage: (index: number) => void;
  productQuantity: number;
  handleQuantityChange: (change: number) => void;
  wishlist: number[];
  toggleWishlist: (id: number) => void;
  renderStars: (rating: number) => JSX.Element;
  addToCart: () => void;
  setCurrentPage: (page: string) => void;
}

const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  selectedProduct,
  selectedImage,
  setSelectedImage,
  productQuantity,
  handleQuantityChange,
  wishlist,
  toggleWishlist,
  renderStars,
  addToCart,
  setCurrentPage
}) => {
  return (
    <div className="py-12 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center gap-2 text-sm text-gray-600">
          <button onClick={() => setCurrentPage('home')} className="hover:text-blue-600">Home</button>
          <span>/</span>
          <button onClick={() => setCurrentPage('products')} className="hover:text-blue-600">Products</button>
          <span>/</span>
          <span className="text-gray-900">{selectedProduct.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <div className="bg-gray-100 rounded-2xl overflow-hidden mb-4 h-[500px]">
              <img
                src={selectedProduct.images[selectedImage]}
                alt={selectedProduct.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="grid grid-cols-3 gap-4">
              {selectedProduct.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`bg-gray-100 rounded-lg overflow-hidden h-32 border-2 transition ${
                    selectedImage === index ? 'border-blue-600' : 'border-transparent hover:border-gray-300'
                  }`}
                >
                  <img
                    src={image}
                    alt={`${selectedProduct.name} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">{selectedProduct.name}</h1>
            
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-2">
                {renderStars(selectedProduct.rating)}
                <span className="text-gray-600">({selectedProduct.reviews} reviews)</span>
              </div>
              <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                {selectedProduct.stock}
              </span>
            </div>

            <div className="mb-6">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-4xl font-bold text-blue-600">${selectedProduct.price}</span>
                <span className="text-xl text-gray-400 line-through">${selectedProduct.originalPrice}</span>
                {selectedProduct.discount && (
                  <span className="px-3 py-1 bg-red-500 text-white rounded-full text-sm font-semibold">
                    {selectedProduct.discount}
                  </span>
                )}
              </div>
            </div>

            <div className="mb-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Description</h3>
              <p className="text-gray-600 leading-relaxed">{selectedProduct.description}</p>
            </div>

            <div className="mb-8">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Key Features</h3>
              <ul className="space-y-2">
                {selectedProduct.features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-3 text-gray-700">
                    <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mb-6">
              <label className="block text-gray-900 font-semibold mb-3">Quantity:</label>
              <div className="flex items-center gap-4">
                <div className="flex items-center border-2 border-gray-300 rounded-lg">
                  <button
                    onClick={() => handleQuantityChange(-1)}
                    className="px-4 py-2 hover:bg-gray-100 transition"
                  >
                    <Minus className="w-5 h-5" />
                  </button>
                  <span className="px-6 py-2 font-semibold">{productQuantity}</span>
                  <button
                    onClick={() => handleQuantityChange(1)}
                    className="px-4 py-2 hover:bg-gray-100 transition"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            <div className="flex gap-4 mb-8">
              <button
                onClick={addToCart}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-lg font-semibold transition flex items-center justify-center gap-2"
              >
                <ShoppingCart className="w-5 h-5" />
                Add to Cart
              </button>
              <button
                onClick={() => toggleWishlist(selectedProduct.id)}
                className={`px-6 py-4 rounded-lg border-2 transition ${
                  wishlist.includes(selectedProduct.id)
                    ? 'bg-red-50 border-red-500 text-red-500'
                    : 'border-gray-300 text-gray-700 hover:border-red-500 hover:text-red-500'
                }`}
              >
                <Heart className={`w-6 h-6 ${wishlist.includes(selectedProduct.id) ? 'fill-current' : ''}`} />
              </button>
            </div>

            <div className="space-y-3 text-gray-600">
              <div className="flex items-center gap-3">
                <Truck className="w-5 h-5 text-blue-500" />
                <span>Free shipping on orders over $50</span>
              </div>
              <div className="flex items-center gap-3">
                <Check className="w-5 h-5 text-blue-500" />
                <span>1-year warranty included</span>
              </div>
              <div className="flex items-center gap-3">
                <Check className="w-5 h-5 text-blue-500" />
                <span>30-day return policy</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;