import React from 'react';
import { Category } from '@/app/types';

interface CategoriesSectionProps {
  categories: Category[];
  setCurrentPage: (page: string) => void;
  setSelectedCategory: (category: string) => void;
}

const CategoriesSection: React.FC<CategoriesSectionProps> = ({
  categories,
  setCurrentPage,
  setSelectedCategory
}) => {
  return (
    <section id="categories" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Shop by Category</h2>
          <p className="text-gray-600 text-lg">
            Find the perfect accessories for your devices from our curated collection
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <div
              key={index}
              onClick={() => { setCurrentPage('products'); setSelectedCategory(category.category); }}
              className="bg-white rounded-2xl p-8 text-center hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-2"
            >
              <div className={`w-20 h-20 ${category.color} rounded-full flex items-center justify-center mx-auto mb-4 text-3xl`}>
                {category.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900">{category.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;