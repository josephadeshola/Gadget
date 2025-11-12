"use client"
import React, { useState, useEffect } from 'react';
import { ChevronRight, Zap, Shield, Headphones } from 'lucide-react';
import Image from 'next/image';

interface HeroSectionProps {
  setCurrentPage: (page: string) => void;
  setSelectedCategory: (category: string) => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({ setCurrentPage, setSelectedCategory }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      badge: "New Collection ✨",
      title: "Premium Phone Cases",
      description: "Protect your device with style. Military-grade protection meets elegant design.",
      buttonText: "Shop Cases",
      category: "Cases",
      bgGradient: "bg-gradient-to-br from-purple-600 via-pink-600 to-red-600",
      glowColor: "bg-pink-500",
      productBg: "bg-gradient-to-br from-purple-500 to-pink-500",
      productIcon: "🛡️"
    },
    {
      badge: "Fast Charging ⚡",
      title: "Power Up Instantly",
      description: "65W super-fast chargers. Get 50% battery in just 15 minutes.",
      buttonText: "Shop Chargers",
      category: "Chargers",
      bgGradient: "bg-gradient-to-br from-orange-600 via-yellow-600 to-amber-600",
      glowColor: "bg-yellow-500",
      productBg: "bg-gradient-to-br from-orange-500 to-yellow-500",
      productIcon: "⚡"
    },
    {
      badge: "Premium Audio 🎧",
      title: "Immersive Sound",
      description: "Wireless earbuds with active noise cancellation. Experience studio-quality audio.",
      buttonText: "Shop Audio",
      category: "Audio",
      bgGradient: "bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600",
      glowColor: "bg-blue-500",
      productBg: "bg-gradient-to-br from-blue-500 to-indigo-500",
      productIcon: "🎧"
    },
    {
      badge: "Best Sellers 🔥",
      title: "Screen Protectors",
      description: "Tempered glass with 9H hardness. Crystal clear protection you can trust.",
      buttonText: "Shop Protection",
      category: "Screen Protectors",
      bgGradient: "bg-gradient-to-br from-teal-600 via-cyan-600 to-blue-600",
      glowColor: "bg-cyan-500",
      productBg: "bg-gradient-to-br from-teal-500 to-cyan-500",
      productIcon: "📱"
    }
  ];

  // Auto-advance slides
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleCategoryClick = (category: string) => {
    setCurrentPage('products');
    setSelectedCategory(category);
  };

  return (
    <section id="home" className="relative min-h-[600px] bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left Sidebar - Categories */}
          <div className="lg:col-span-3 space-y-4">
            <div 
              onClick={() => handleCategoryClick('Cases')}
              className="group relative bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mb-4">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Phone Cases</h3>
                <p className="text-sm text-gray-600 mb-4">Premium protection with style</p>
                <span className="text-purple-600 font-semibold text-sm flex items-center gap-1">
                  Shop Now <ChevronRight className="w-4 h-4" />
                </span>
              </div>
            </div>

            <div 
              onClick={() => handleCategoryClick('Chargers')}
              className="group relative bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/10 to-orange-500/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-xl flex items-center justify-center mb-4">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Fast Chargers</h3>
                <p className="text-sm text-gray-600 mb-4">Power up in minutes</p>
                <span className="text-orange-600 font-semibold text-sm flex items-center gap-1">
                  Shop Now <ChevronRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          </div>

          {/* Center - Main Hero with Animated Carousel */}
          <div className="lg:col-span-6 relative rounded-3xl overflow-hidden shadow-2xl">
            {/* Animated Slides */}
            <div className="relative h-full min-h-[500px]">
              {slides.map((slide, index) => (
                <div
                  key={index}
                  className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
                    currentSlide === index
                      ? 'opacity-100 translate-x-0'
                      : currentSlide > index
                      ? 'opacity-0 -translate-x-full'
                      : 'opacity-0 translate-x-full'
                  }`}
                >
                  {/* Background Image */}
                  <div className="absolute inset-0">
                    <div className={`w-full h-full ${slide.bgGradient}`}></div>
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent"></div>
                    
                    {/* Pattern Overlay */}
                    <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNiIgc3Ryb2tlPSIjZmZmIiBzdHJva2Utb3BhY2l0eT0iLjA1IiBzdHJva2Utd2lkdGg9IjIiLz48L2c+PC9zdmc+')] opacity-20"></div>
                  </div>

                  {/* Content */}
                  <div className="relative z-10 p-8 md:p-12 h-full flex items-center">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center w-full">
                      {/* Text Content */}
                      <div className={`transition-all duration-700 delay-300 ${
                        currentSlide === index ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                      }`}>
                        <div className="inline-block bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
                          <span className="text-white text-sm font-semibold">{slide.badge}</span>
                        </div>
                        
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight">
                          {slide.title}
                        </h1>
                        
                        <p className="text-lg text-gray-100 mb-8 max-w-md">
                          {slide.description}
                        </p>
                        
                        <div className="flex flex-wrap gap-4">
                          <button 
                            onClick={() => handleCategoryClick(slide.category)}
                            className="bg-white text-gray-900 px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg flex items-center gap-2"
                          >
                            {slide.buttonText} <ChevronRight className="w-5 h-5" />
                          </button>
                        </div>
                      </div>

                      {/* Product Image */}
                      <div className={`relative transition-all duration-700 delay-500 ${
                        currentSlide === index ? 'opacity-100 scale-100 rotate-0' : 'opacity-0 scale-90 rotate-6'
                      }`}>
                        <div className="relative w-full h-80 md:h-96 flex items-center justify-center">
                          {/* Glow Effect */}
                          <div className={`absolute inset-0 ${slide.glowColor} blur-3xl opacity-30 rounded-full`}></div>
                          
                          {/* Product Mockup */}
                          <div className="relative z-10 w-64 h-80 bg-gradient-to-br from-gray-800 to-gray-900 rounded-[3rem] shadow-2xl p-3 transform hover:scale-105 transition-transform">
                            <div className={`w-full h-full ${slide.productBg} rounded-[2.5rem] flex items-center justify-center text-white font-bold text-2xl`}>
                              {slide.productIcon}
                            </div>
                            {/* Phone Notch */}
                            <div className="absolute top-6 left-1/2 -translate-x-1/2 w-32 h-6 bg-gray-900 rounded-full"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Navigation Dots */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-3">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`transition-all duration-300 rounded-full ${
                    currentSlide === index
                      ? 'w-12 h-3 bg-white'
                      : 'w-3 h-3 bg-white/40 hover:bg-white/60'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-white/10 backdrop-blur-sm hover:bg-white/20 rounded-full flex items-center justify-center transition-all group"
              aria-label="Previous slide"
            >
              <ChevronRight className="w-6 h-6 text-white rotate-180 group-hover:scale-110 transition-transform" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-white/10 backdrop-blur-sm hover:bg-white/20 rounded-full flex items-center justify-center transition-all group"
              aria-label="Next slide"
            >
              <ChevronRight className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
            </button>
          </div>

          {/* Right Sidebar - Featured Category */}
          <div className="lg:col-span-3 space-y-4">
            <div 
              onClick={() => handleCategoryClick('Audio')}
              className="group relative bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mb-4">
                  <Headphones className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Audio Gear</h3>
                <p className="text-sm text-gray-600 mb-4">Immersive sound quality</p>
                <span className="text-blue-600 font-semibold text-sm flex items-center gap-1">
                  Shop Now <ChevronRight className="w-4 h-4" />
                </span>
              </div>
            </div>

            <div className="relative bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl p-6 shadow-md overflow-hidden">
              <div className="relative z-10">
                <div className="text-white text-sm font-semibold mb-2">Limited Offer</div>
                <h3 className="text-2xl font-bold text-white mb-2">Up to 40% OFF</h3>
                <p className="text-green-100 text-sm mb-4">On selected accessories</p>
                <button 
                  onClick={() => handleCategoryClick('All Products')}
                  className="bg-white text-green-600 px-6 py-3 rounded-lg font-bold hover:bg-green-50 transition-all text-sm"
                >
                  Claim Deal
                </button>
              </div>
              <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/10 rounded-full"></div>
            </div>
          </div>

        </div>

        {/* Features Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
          <div className="bg-white rounded-xl p-4 shadow-sm text-center">
            <div className="text-2xl mb-2">🚚</div>
            <div className="font-semibold text-gray-900 text-sm">Free Shipping</div>
            <div className="text-gray-500 text-xs">On orders over $50</div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm text-center">
            <div className="text-2xl mb-2">🔒</div>
            <div className="font-semibold text-gray-900 text-sm">Secure Payment</div>
            <div className="text-gray-500 text-xs">100% protected</div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm text-center">
            <div className="text-2xl mb-2">↩️</div>
            <div className="font-semibold text-gray-900 text-sm">Easy Returns</div>
            <div className="text-gray-500 text-xs">30-day guarantee</div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm text-center">
            <div className="text-2xl mb-2">⚡</div>
            <div className="font-semibold text-gray-900 text-sm">Fast Delivery</div>
            <div className="text-gray-500 text-xs">2-3 business days</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;