// Asset management for the e-commerce app
// This file exports all local assets for easy import throughout the app

export const images = {
  coins: require('../../assets/images/coins-8g.jpg'),
  // Add more local images here as needed
};

// Placeholder images for products that don't have local assets
export const placeholderImages = {
  product1: 'https://picsum.photos/400/400?random=1',
  product2: 'https://picsum.photos/400/400?random=2', 
  product3: 'https://picsum.photos/400/400?random=3',
  product4: 'https://picsum.photos/400/400?random=4',
  product5: 'https://picsum.photos/400/400?random=5',
  product6: 'https://picsum.photos/400/400?random=6',
  product7: 'https://picsum.photos/400/400?random=7',
  product8: 'https://picsum.photos/400/400?random=8',
};

// Function to get image source (local or remote)
export const getImageSource = (imageName: keyof typeof images | string) => {
  if (imageName in images) {
    return images[imageName as keyof typeof images];
  }
  // Return remote URL if not a local asset
  return { uri: imageName };
};