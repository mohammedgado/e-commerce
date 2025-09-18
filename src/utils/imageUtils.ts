import { ImageSourcePropType } from 'react-native';

// Local image assets
const localImages = {
  local_coins: require('../../assets/images/coins-8g.jpg'),
  // Add more local images here
};

// Function to get the correct image source
export const getImageSource = (imageUrl: string): ImageSourcePropType => {
  // Check if it's a local image identifier
  if (imageUrl.startsWith('local_') && imageUrl in localImages) {
    return localImages[imageUrl as keyof typeof localImages];
  }
  
  // Return remote URI for other images
  return { uri: imageUrl };
};

// Function to check if an image is local
export const isLocalImage = (imageUrl: string): boolean => {
  return imageUrl.startsWith('local_') && imageUrl in localImages;
};