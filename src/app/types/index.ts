export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviews: number;
  category: string;
  stock: string;
  discount: string;
  description: string;
  features: string[];
  images: string[];
}

export interface Category {
  name: string;
  icon: string;
  color: string;
  category: string;
}