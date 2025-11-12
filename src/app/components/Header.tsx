"use client"
import React, { useState, useEffect } from 'react';
import { ShoppingCart, Menu, X, Facebook, Twitter, Instagram, Youtube, Phone, Mail, MapPin } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  currentPage: string;
  setCurrentPage: (page: string) => void;
  setSelectedCategory: (category: string) => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
}

const Header: React.FC<HeaderProps> = ({
  cartCount,
  currentPage,
  setCurrentPage,
  setSelectedCategory,
  mobileMenuOpen,
  setMobileMenuOpen
}) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50">
      {/* Top Bar - Hides on scroll */}
      <div className={`bg-gray-200 transition-all duration-300 overflow-hidden ${
        isScrolled ? 'max-h-0 opacity-0' : 'max-h-20 opacity-100'
      }`}>
        <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-4">
          <div className="flex justify-between items-center py-4">
            <div className="flex gap-[28px]">
              <div>
                <span className="text-[#1A1A1A] text-[12px]">SHOP EVENTS & SAVE UP TO</span> <span className="text-blue-600">65% OFF!</span>
              </div>
              <div className="hidden sm:block">
                <span className="text-[#1A1A1A] text-[12px]"> Call Us:</span><span className="text-blue-600"> 001-1234-88888</span>
              </div>
            </div>
            <div className="flex gap-3">
              <a href="#" className="w-6 h-6 hover:bg-blue-600 rounded-lg flex items-center justify-center transition">
                <Facebook className="w-4 text-[#1A1A1A] hover:text-[#FFFFFF] h-4" />
              </a>
              <a href="#" className="w-6 h-6 hover:bg-blue-600 rounded-lg flex items-center justify-center transition">
                <Twitter className="w-4 text-[#1A1A1A] hover:text-[#FFFFFF] h-4" />
              </a>
              <a href="#" className="w-6 h-6 hover:bg-blue-600 rounded-lg flex items-center justify-center transition">
                <Instagram className="w-4 text-[#1A1A1A] hover:text-[#FFFFFF] h-4" />
              </a>
              <a href="#" className="w-6 h-6 hover:bg-blue-600 rounded-lg flex items-center justify-center transition">
                <Youtube className="w-4 text-[#1A1A1A] hover:text-[#FFFFFF] h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation - Becomes fixed with background on scroll */}
      <div className={`transition-all duration-300 ${
        isScrolled 
          ? 'bg-white shadow-lg' 
          : 'bg-white/80 backdrop-blur-sm'
      }`}>
        <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-4">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                GL
              </div>
              <span className="text-[17px] leading-[16.2px] tracking-[0%] font-bold text-gray-900">
                GadgetsLord
              </span>
            </div>

            <nav className="hidden font-normal text-[13.67px] leading-[140%] tracking-[1%] md:flex items-center gap-8">
              <button
                onClick={() => setCurrentPage('home')}
                className={`${currentPage === 'home' ? 'text-blue-600' : 'text-gray-600'} hover:text-blue-600 transition`}
              >
                Home
              </button>
              <button
                onClick={() => { setCurrentPage('products'); setSelectedCategory('All Products'); }}
                className={`${currentPage === 'products' ? 'text-blue-600' : 'text-gray-600'} hover:text-blue-600 transition`}
              >
                Products
              </button>
              <a href="#about" className="text-gray-600 hover:text-blue-600 transition">About</a>
              <a href="#contact" className="text-gray-600 hover:text-blue-600 transition">Contact</a>
            </nav>

            <div className="flex items-center gap-4">
              <button className="relative p-2 hover:bg-gray-100 rounded-full transition">
                <ShoppingCart className="w-5 h-5 cursor-pointer text-blue-700" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-blue-600 text-white text-xs rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
              <div className="font-[400] space-x-1 text-[13.67px] leading-[140%] tracking-[1%] hidden sm:block">
                <button className='cursor-pointer hover:text-blue-600 transition'>Register</button>
                <span>/</span>
                <button className='cursor-pointer hover:text-blue-600 transition'>Sign in</button>
              </div>
              <button
                className="md:hidden p-2"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 border-t">
              <nav className="flex flex-col gap-4">
                <button
                  onClick={() => { setCurrentPage('home'); setMobileMenuOpen(false); }}
                  className="text-gray-900 hover:text-blue-600 transition text-left"
                >
                  Home
                </button>
                <button
                  onClick={() => { setCurrentPage('products'); setSelectedCategory('All Products'); setMobileMenuOpen(false); }}
                  className="text-gray-600 hover:text-blue-600 transition text-left"
                >
                  Products
                </button>
                <a href="#about" className="text-gray-600 hover:text-blue-600 transition" onClick={() => setMobileMenuOpen(false)}>
                  About
                </a>
                <a href="#contact" className="text-gray-600 hover:text-blue-600 transition" onClick={() => setMobileMenuOpen(false)}>
                  Contact
                </a>
              </nav>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;