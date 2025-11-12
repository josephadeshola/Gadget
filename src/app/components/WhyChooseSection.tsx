import React from 'react';
import { Check, Truck, Headphones } from 'lucide-react';

const WhyChooseSection: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose TechNova?</h2>
          <p className="text-gray-600 text-lg">
            We're committed to providing you with the best tech accessories and exceptional service
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-2xl p-8 text-center shadow-lg">
            <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Premium Quality</h3>
            <p className="text-gray-600 leading-relaxed">
              All our products undergo rigorous quality testing to ensure they meet the highest standards.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-8 text-center shadow-lg">
            <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <Truck className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Fast Shipping</h3>
            <p className="text-gray-600 leading-relaxed">
              Free shipping on orders over $50 with express delivery options available nationwide.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-8 text-center shadow-lg">
            <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <Headphones className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">24/7 Support</h3>
            <p className="text-gray-600 leading-relaxed">
              Our dedicated support team is always ready to help you with any questions or concerns.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;