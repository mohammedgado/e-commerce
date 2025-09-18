import { Product } from '../types';

// Mock product data with local and placeholder images
const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Golden Investment Coins Collection',
    price: 1299.99,
    image: 'local_coins',
    images: [
      'local_coins',
      'local_coins',
      'local_coins',
    ],
    description: 'Premium collection of golden investment coins featuring ancient designs and modern craftsmanship. Perfect for collectors and investors seeking tangible assets.',
    specifications: {
      'Material': '24K Gold',
      'Weight': '1 oz each',
      'Purity': '99.99%',
      'Mintage': 'Limited Edition',
      'Certificate': 'Included',
    },
    category: 'Collectibles',
    rating: 4.8,
    reviews: 892,
    inStock: true,
  },
  {
    id: '2',
    name: 'Smartphone Pro Max',
    price: 999.99,
    image: 'local_coins',
    images: [
      'local_coins',
      'local_coins',
      'local_coins',
    ],
    description: 'Latest flagship smartphone with advanced camera system, powerful processor, and all-day battery life.',
    specifications: {
      'Display': '6.7" Super Retina XDR',
      'Storage': '256GB',
      'Camera': '48MP + 12MP + 12MP',
      'Battery': '4352 mAh',
      'Processor': 'A17 Pro chip',
    },
    category: 'Electronics',
    rating: 4.8,
    reviews: 15834,
    inStock: true,
  },
  {
    id: '3',
    name: 'Gaming Laptop Ultra',
    price: 1599.99,
    image: 'local_coins',
    images: [
      'local_coins',
      'local_coins',
      'local_coins',
    ],
    description: 'High-performance gaming laptop with RTX graphics, fast refresh rate display, and advanced cooling system.',
    specifications: {
      'Processor': 'Intel Core i7-13700H',
      'Graphics': 'NVIDIA RTX 4060',
      'RAM': '16GB DDR5',
      'Storage': '1TB SSD',
      'Display': '15.6" 144Hz',
    },
    category: 'Computers',
    rating: 4.6,
    reviews: 892,
    inStock: true,
  },
  {
    id: '4',
    name: 'Smart Watch Series 9',
    price: 399.99,
    image: 'local_coins',
    images: [
      'local_coins',
      'local_coins',
      'local_coins',
    ],
    description: 'Advanced smartwatch with health monitoring, GPS tracking, and cellular connectivity.',
    specifications: {
      'Display': '1.9" Always-On Retina',
      'Battery Life': '18 hours',
      'Water Resistance': '50 meters',
      'Health Features': 'ECG, Blood Oxygen, Heart Rate',
      'Connectivity': 'Wi-Fi, Bluetooth, Cellular',
    },
    category: 'Wearables',
    rating: 4.4,
    reviews: 3421,
    inStock: true,
  },
  {
    id: '5',
    name: 'Wireless Charging Station',
    price: 79.99,
    image: 'local_coins',
    images: [
      'local_coins',
      'local_coins',
      'local_coins',
    ],
    description: 'Premium 3-in-1 wireless charging station for phone, watch, and earbuds with fast charging support.',
    specifications: {
      'Input': '15W Fast Charging',
      'Compatibility': 'iPhone, Samsung, AirPods',
      'Material': 'Aluminum Alloy',
      'Dimensions': '200 x 120 x 20mm',
      'Certification': 'Qi Certified',
    },
    category: 'Accessories',
    rating: 4.2,
    reviews: 756,
    inStock: true,
  },
  {
    id: '6',
    name: 'Mechanical Gaming Keyboard',
    price: 159.99,
    image: 'local_coins',
    images: [
      'local_coins',
      'local_coins',
      'local_coins',
    ],
    description: 'RGB mechanical gaming keyboard with custom switches, programmable keys, and premium build quality.',
    specifications: {
      'Switch Type': 'Cherry MX Red',
      'Layout': 'Full Size (104 keys)',
      'Backlighting': 'RGB Per-Key',
      'Connection': 'USB-C',
      'Polling Rate': '1000Hz',
    },
    category: 'Gaming',
    rating: 4.7,
    reviews: 1234,
    inStock: true,
  },
  {
    id: '7',
    name: 'Fitness Tracker Pro',
    price: 199.99,
    image: 'local_coins',
    images: [
      'local_coins',
      'local_coins',
      'local_coins',
    ],
    description: 'Advanced fitness tracker with GPS, heart rate monitoring, sleep tracking, and 7-day battery life.',
    specifications: {
      'Battery Life': '7 days',
      'Water Rating': '5ATM',
      'GPS': 'Built-in GPS',
      'Sensors': 'Heart Rate, SpO2, Accelerometer',
      'Display': '1.1" AMOLED',
    },
    category: 'Fitness',
    rating: 4.3,
    reviews: 2156,
    inStock: true,
  },
  {
    id: '8',
    name: 'Professional Camera Lens',
    price: 899.99,
    image: 'local_coins',
    images: [
      'local_coins',
      'local_coins',
      'local_coins',
    ],
    description: 'Professional 85mm f/1.4 portrait lens with exceptional image quality and beautiful bokeh.',
    specifications: {
      'Focal Length': '85mm',
      'Aperture': 'f/1.4 - f/16',
      'Mount': 'Canon EF',
      'Weight': '950g',
      'Filter Size': '77mm',
    },
    category: 'Photography',
    rating: 4.9,
    reviews: 445,
    inStock: false,
  },
];

// Simulate API delays
const delay = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms));

export const productService = {
  // Get all products with pagination
  async getProducts(page: number = 1, limit: number = 10): Promise<{ products: Product[]; total: number; hasMore: boolean }> {
    await delay(800); // Simulate network delay
    
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const products = mockProducts.slice(startIndex, endIndex);
    
    return {
      products,
      total: mockProducts.length,
      hasMore: endIndex < mockProducts.length,
    };
  },

  // Get product by ID
  async getProductById(id: string): Promise<Product | null> {
    await delay(500);
    
    const product = mockProducts.find(p => p.id === id);
    return product || null;
  },

  // Search products
  async searchProducts(query: string): Promise<Product[]> {
    await delay(600);
    
    const lowercaseQuery = query.toLowerCase();
    return mockProducts.filter(product =>
      product.name.toLowerCase().includes(lowercaseQuery) ||
      product.description.toLowerCase().includes(lowercaseQuery) ||
      product.category.toLowerCase().includes(lowercaseQuery)
    );
  },

  // Get products by category
  async getProductsByCategory(category: string): Promise<Product[]> {
    await delay(500);
    
    return mockProducts.filter(product =>
      product.category.toLowerCase() === category.toLowerCase()
    );
  },
};