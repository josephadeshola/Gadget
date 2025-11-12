"use client"
import React, { useState } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import CategoriesSection from './components/CategoriesSection';
import FeaturedProductsSection from './components/FeaturedProductsSection';
import WhyChooseSection from './components/WhyChooseSection';
import NewsletterSection from './components/NewsletterSection';
import Footer from './components/Footer';
import ProductsPage from './components/ProductsPage';
import ProductDetailPage from './components/ProductDetailPage';
import { allProducts, categories, productCategories } from './data/products';
import { Product } from './types';

export default function TechNovaGadgets() {
  const [email, setEmail] = useState('');
  const [cartCount, setCartCount] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('All Products');
  const [sortBy, setSortBy] = useState('name');
  const [productQuantity, setProductQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [wishlist, setWishlist] = useState<number[]>([]);

  const products = allProducts.slice(0, 4);

  const getFilteredProducts = () => {
    let filtered = selectedCategory === 'All Products' 
      ? allProducts 
      : allProducts.filter(p => p.category === selectedCategory);
    
    return filtered.sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0;
    });
  };

  const handleQuantityChange = (change: number) => {
    const newQuantity = productQuantity + change;
    if (newQuantity >= 1 && newQuantity <= 10) {
      setProductQuantity(newQuantity);
    }
  };

  const toggleWishlist = (productId: number) => {
    if (wishlist.includes(productId)) {
      setWishlist(wishlist.filter(id => id !== productId));
    } else {
      setWishlist([...wishlist, productId]);
    }
  };

  const viewProduct = (product: Product) => {
    setSelectedProduct(product);
    setCurrentPage('product');
    setProductQuantity(1);
    setSelectedImage(0);
    window.scrollTo(0, 0);
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => {
        setSubscribed(false);
        setEmail('');
      }, 3000);
    }
  };

  const addToCart = () => {
    setCartCount(cartCount + 1);
  };

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center gap-1">
        {[...Array(5)].map((_, i) => (
          <span key={i} className={`text-sm ${i < Math.floor(rating) ? 'text-yellow-400' : 'text-gray-300'}`}>
            ★
          </span>
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-white">
      <Header 
        cartCount={cartCount}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        setSelectedCategory={setSelectedCategory}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />

      {currentPage === 'products' && (
        <ProductsPage 
          allProducts={allProducts}
          selectedCategory={selectedCategory}
          sortBy={sortBy}
          setSortBy={setSortBy}
          setSelectedCategory={setSelectedCategory}
          productCategories={productCategories}
          getFilteredProducts={getFilteredProducts}
          renderStars={renderStars}
          viewProduct={viewProduct}
          addToCart={addToCart}
        />
      )}

      {currentPage === 'product' && selectedProduct && (
        <ProductDetailPage 
          selectedProduct={selectedProduct}
          selectedImage={selectedImage}
          setSelectedImage={setSelectedImage}
          productQuantity={productQuantity}
          handleQuantityChange={handleQuantityChange}
          wishlist={wishlist}
          toggleWishlist={toggleWishlist}
          renderStars={renderStars}
          addToCart={addToCart}
          setCurrentPage={setCurrentPage}
        />
      )}

      {currentPage === 'home' && (
        <>
          <HeroSection setCurrentPage={setCurrentPage} setSelectedCategory={setSelectedCategory} />
          <CategoriesSection categories={categories} setCurrentPage={setCurrentPage} setSelectedCategory={setSelectedCategory} />
          <FeaturedProductsSection 
            products={products}
            renderStars={renderStars}
            viewProduct={viewProduct}
            addToCart={addToCart}
            setCurrentPage={setCurrentPage}
            setSelectedCategory={setSelectedCategory}
          />
          <WhyChooseSection />
          <NewsletterSection 
            email={email}
            setEmail={setEmail}
            handleSubscribe={handleSubscribe}
            subscribed={subscribed}
          />
          <Footer />
        </>
      )}
    </div>
  );
}