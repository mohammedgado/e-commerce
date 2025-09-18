import { useMemo } from 'react';
import { Image as RNImage } from 'react-native';
import React from 'react';

/**
 * Performance utility functions for React Native app
 */

// Debounce function for search and other rapid input handling
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  delay: number
): ((...args: Parameters<T>) => void) => {
  let timeoutId: ReturnType<typeof setTimeout>;
  
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
};

// Throttle function for scroll events and similar high-frequency events
export const throttle = <T extends (...args: any[]) => any>(
  func: T,
  delay: number
): ((...args: Parameters<T>) => void) => {
  let lastCall = 0;
  
  return (...args: Parameters<T>) => {
    const now = Date.now();
    if (now - lastCall >= delay) {
      lastCall = now;
      func(...args);
    }
  };
};

// Memoized calculation hook for expensive computations
export const useMemoizedCalculation = <T>(
  calculation: () => T,
  dependencies: React.DependencyList
): T => {
  return useMemo(calculation, dependencies);
};

// Format currency with performance optimization
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
};

// Image cache management
class ImageCache {
  private cache = new Map<string, boolean>();
  
  isImageCached(uri: string): boolean {
    return this.cache.has(uri);
  }
  
  setCached(uri: string): void {
    this.cache.set(uri, true);
  }
  
  clearCache(): void {
    this.cache.clear();
  }
  
  getCacheSize(): number {
    return this.cache.size;
  }
}

export const imageCache = new ImageCache();

// Preload images for better performance (React Native specific)
export const preloadImages = async (imageUris: string[]): Promise<void> => {
  const promises = imageUris.map((uri) => {
    return RNImage.prefetch(uri).then(() => {
      imageCache.setCached(uri);
    }).catch((error) => {
      console.warn(`Failed to preload image: ${uri}`, error);
    });
  });
  
  try {
    await Promise.allSettled(promises);
  } catch (error) {
    console.warn('Some images failed to preload:', error);
  }
};

// Generate unique key for FlatList items
export const generateItemKey = (item: any, index: number): string => {
  return item.id ? `${item.id}` : `item_${index}`;
};

// Optimize FlatList getItemLayout for known item dimensions
export const getItemLayout = (itemHeight: number, separatorHeight: number = 0) => (
  data: any,
  index: number
) => ({
  length: itemHeight,
  offset: (itemHeight + separatorHeight) * index,
  index,
});

// Memory-efficient array chunking
export const chunkArray = <T>(array: T[], chunkSize: number): T[][] => {
  const chunks: T[][] = [];
  for (let i = 0; i < array.length; i += chunkSize) {
    chunks.push(array.slice(i, i + chunkSize));
  }
  return chunks;
};

// Check if device has limited memory (helps decide on optimization strategies)
export const isLowEndDevice = (): boolean => {
  // In React Native, we can use a simple heuristic
  // This could be enhanced with device-specific checks
  return false; // Default to false for React Native
};