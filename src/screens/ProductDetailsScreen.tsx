import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useRoute, RouteProp } from '@react-navigation/native';
import { useAppSelector, useAppDispatch } from '../store';
import { addToCart } from '../store/cartSlice';
import { useProduct } from '../hooks/useProducts';
import { RootStackParamList } from '../types';
import { getImageSource } from '../utils/imageUtils';

type ProductDetailsRouteProp = RouteProp<RootStackParamList, 'ProductDetails'>;

const { width } = Dimensions.get('window');

const ProductDetailsScreen = () => {
  const route = useRoute<ProductDetailsRouteProp>();
  const dispatch = useAppDispatch();
  const theme = useAppSelector((state) => state.theme.theme);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const { productId } = route.params;
  const { data: product, isLoading, error } = useProduct(productId);

  const handleAddToCart = useCallback(() => {
    if (product && product.inStock) {
      dispatch(addToCart(product));
      Alert.alert('Success', `${product.name} added to cart!`);
    }
  }, [dispatch, product]);

  const handleImageScroll = useCallback((event: any) => {
    const scrollPosition = event.nativeEvent.contentOffset.x;
    const currentIndex = Math.round(scrollPosition / width);
    setCurrentImageIndex(currentIndex);
  }, []);

  if (isLoading) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text style={[styles.loadingText, { color: theme.colors.text }]}>Loading product...</Text>
      </View>
    );
  }

  if (error || !product) {
    return (
      <View style={[styles.errorContainer, { backgroundColor: theme.colors.background }]}>
        <Text style={[styles.errorText, { color: theme.colors.error }]}>
          Product not found or failed to load.
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Image Carousel */}
        <View style={styles.imageContainer}>
          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={handleImageScroll}
            style={styles.imageScrollView}
          >
            {product.images.map((image, index) => (
              <Image
                key={index}
                source={getImageSource(image)}
                style={styles.productImage}
                resizeMode="cover"
              />
            ))}
          </ScrollView>
          
          {/* Image Indicators */}
          <View style={styles.imageIndicators}>
            {product.images.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.indicator,
                  {
                    backgroundColor: index === currentImageIndex 
                      ? theme.colors.primary 
                      : theme.colors.textSecondary,
                  },
                ]}
              />
            ))}
          </View>
        </View>

        {/* Product Information */}
        <View style={[styles.contentContainer, { backgroundColor: theme.colors.background }]}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={[styles.productName, { color: theme.colors.text }]}>
              {product.name}
            </Text>
            <Text style={[styles.productPrice, { color: theme.colors.primary }]}>
              ${product.price.toFixed(2)}
            </Text>
          </View>

          {/* Rating and Reviews */}
          <View style={styles.ratingContainer}>
            <Text style={[styles.rating, { color: theme.colors.textSecondary }]}>
              ⭐ {product.rating} ({product.reviews} reviews)
            </Text>
            <Text style={[
              styles.stockStatus, 
              { color: product.inStock ? theme.colors.success : theme.colors.error }
            ]}>
              {product.inStock ? 'In Stock' : 'Out of Stock'}
            </Text>
          </View>

          {/* Description */}
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
              Description
            </Text>
            <Text style={[styles.description, { color: theme.colors.textSecondary }]}>
              {product.description}
            </Text>
          </View>

          {/* Specifications */}
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
              Specifications
            </Text>
            {Object.entries(product.specifications).map(([key, value]) => (
              <View key={key} style={styles.specificationRow}>
                <Text style={[styles.specKey, { color: theme.colors.text }]}>
                  {key}:
                </Text>
                <Text style={[styles.specValue, { color: theme.colors.textSecondary }]}>
                  {value}
                </Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Add to Cart Button */}
      <View style={[styles.bottomContainer, { 
        backgroundColor: theme.colors.surface,
        borderTopColor: theme.colors.border 
      }]}>
        <TouchableOpacity
          style={[
            styles.addToCartButton,
            { 
              backgroundColor: product.inStock ? theme.colors.primary : theme.colors.textSecondary,
            },
          ]}
          onPress={handleAddToCart}
          disabled={!product.inStock}
        >
          <Text style={styles.addToCartText}>
            {product.inStock ? 'Add to Cart' : 'Out of Stock'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    fontSize: 16,
    textAlign: 'center',
  },
  imageContainer: {
    position: 'relative',
  },
  imageScrollView: {
    height: 300,
  },
  productImage: {
    width,
    height: 300,
  },
  imageIndicators: {
    position: 'absolute',
    bottom: 16,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  indicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
  },
  contentContainer: {
    padding: 20,
  },
  header: {
    marginBottom: 16,
  },
  productName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  productPrice: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  ratingContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  rating: {
    fontSize: 16,
  },
  stockStatus: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
  },
  specificationRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 0.5,
    borderBottomColor: '#E0E0E0',
  },
  specKey: {
    fontSize: 16,
    fontWeight: '500',
    flex: 1,
  },
  specValue: {
    fontSize: 16,
    flex: 1,
    textAlign: 'right',
  },
  bottomContainer: {
    padding: 20,
    borderTopWidth: 1,
  },
  addToCartButton: {
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  addToCartText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default ProductDetailsScreen;