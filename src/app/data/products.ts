import { Product, Category } from '@/app/types';

export const allProducts: Product[] = [
  {
    id: 1,
    name: 'Adjustable Phone Stand',
    price: 29.99,
    originalPrice: 39.99,
    rating: 4.5,
    reviews: 287,
    category: 'Stands',
    stock: 'In Stock',
    discount: '25% OFF',
    description: 'Premium aluminum phone stand with adjustable angles and universal compatibility.',
    features: [
      'Adjustable Angles',
      'Aluminum Construction',
      'Universal Compatibility',
      'Anti-Slip Pads'
    ],
    images: [
      'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=600&h=600&fit=crop'
    ]
  },
  {
    id: 2,
    name: 'Wireless Earbuds Pro',
    price: 129.99,
    originalPrice: 199.99,
    rating: 4.5,
    reviews: 324,
    category: 'Earphones',
    stock: 'In Stock',
    discount: 'Save $70',
    description: 'High-quality wireless earbuds with noise cancellation and long battery life.',
    features: [
      'Active Noise Cancellation',
      'Premium Sound Quality',
      '30-Hour Battery Life',
      'Water Resistant'
    ],
    images: [
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&h=600&fit=crop'
    ]
  },
  {
    id: 3,
    name: 'Bluetooth Gaming Earphones',
    price: 89.99,
    originalPrice: 119.99,
    rating: 4.7,
    reviews: 189,
    category: 'Earphones',
    stock: 'In Stock',
    discount: 'Save $30',
    description: 'Premium gaming earphones with RGB lighting and immersive sound.',
    features: [
      'RGB Lighting',
      'Low Latency',
      'Surround Sound',
      'Comfortable Fit'
    ],
    images: [
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600&h=600&fit=crop'
    ]
  },
  {
    id: 4,
    name: 'Fast Charging Cable USB-C',
    price: 24.99,
    originalPrice: 34.99,
    rating: 4.8,
    reviews: 156,
    category: 'Cables',
    stock: 'In Stock',
    discount: 'Save $10',
    description: 'Durable braided USB-C cable with fast charging support.',
    features: [
      'Fast Charging',
      'Braided Design',
      'Universal Compatibility',
      '6ft Length'
    ],
    images: [
      'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=600&h=600&fit=crop'
    ]
  },
  {
    id: 5,
    name: 'Smartwatch S5',
    price: 299.99,
    originalPrice: 399.99,
    rating: 4.7,
    reviews: 892,
    category: 'Smartwatches',
    stock: 'In Stock',
    discount: 'Save $100',
    description: 'Advanced smartwatch with health tracking and fitness features.',
    features: [
      'Heart Rate Monitor',
      'GPS Tracking',
      'Water Resistant',
      '7-Day Battery'
    ],
    images: [
      'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=600&h=600&fit=crop'
    ]
  },
  {
    id: 6,
    name: 'Protective Phone Case',
    price: 39.99,
    originalPrice: 49.99,
    rating: 4.6,
    reviews: 203,
    category: 'Cases',
    stock: 'In Stock',
    discount: 'Save $10',
    description: 'Military-grade protection with sleek design for your phone.',
    features: [
      'Military-Grade Protection',
      'Slim Profile',
      'Wireless Charging Compatible',
      'Raised Edges'
    ],
    images: [
      'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=600&h=600&fit=crop'
    ]
  },
  {
    id: 7,
    name: 'Portable Power Bank 20000mAh',
    price: 79.99,
    originalPrice: 99.99,
    rating: 4.8,
    reviews: 445,
    category: 'Power Banks',
    stock: 'In Stock',
    discount: 'Save $20',
    description: 'High-capacity power bank with fast charging for all devices.',
    features: [
      '20000mAh Capacity',
      'Dual USB Ports',
      'Fast Charging',
      'LED Display'
    ],
    images: [
      'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=600&h=600&fit=crop'
    ]
  },
  {
    id: 8,
    name: 'Wireless Charger Pad',
    price: 34.99,
    originalPrice: 49.99,
    rating: 4.5,
    reviews: 312,
    category: 'Chargers',
    stock: 'In Stock',
    discount: 'Save $15',
    description: 'Fast wireless charging pad with LED indicator and non-slip surface.',
    features: [
      'Fast Wireless Charging',
      'LED Indicator',
      'Non-Slip Surface',
      'Universal Compatibility'
    ],
    images: [
      'https://images.unsplash.com/photo-1591290619762-c588f8305757?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1591290619762-c588f8305757?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1591290619762-c588f8305757?w=600&h=600&fit=crop'
    ]
  }
];

export const categories: Category[] = [
  { name: 'Earphones', icon: '🎧', color: 'bg-blue-500', category: 'Earphones' },
  { name: 'Chargers', icon: '🔌', color: 'bg-green-500', category: 'Chargers' },
  { name: 'Cases', icon: '📱', color: 'bg-purple-500', category: 'Cases' },
  { name: 'Smartwatches', icon: '⌚', color: 'bg-orange-500', category: 'Smartwatches' }
];

export const productCategories = ['All Products', 'Chargers', 'Earphones', 'Cases', 'Smartwatches', 'Power Banks', 'Cables', 'Stands'];