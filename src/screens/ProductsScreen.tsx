import React, { useState, useCallback, useMemo } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  RefreshControl,
  TextInput,
  ActivityIndicator,
  Image,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useAppSelector, useAppDispatch } from '../store';
import { addToCart } from '../store/cartSlice';
import { toggleTheme } from '../store/themeSlice';
import { useInfiniteProducts, useSearchProducts } from '../hooks/useProducts';
import { Product, RootStackParamList } from '../types';
import { getImageSource } from '../utils/imageUtils';

type ProductsScreenNavigationProp = StackNavigationProp<RootStackParamList>;

interface ProductItemProps {
  product: Product;
  onPress: () => void;
  onAddToCart: () => void;
  theme: any;
}

const ProductItem = React.memo<ProductItemProps>(({ product, onPress, onAddToCart, theme }) => (
  <TouchableOpacity style={[styles.productItem, { backgroundColor: theme.colors.surface }]} onPress={onPress}>
    <Image
      source={getImageSource(product.image)}
      style={styles.productImage}
      resizeMode="cover"
    />
    <View style={styles.productInfo}>
      <Text style={[styles.productName, { color: theme.colors.text }]} numberOfLines={2}>
        {product.name}
      </Text>
      <Text style={[styles.productDescription, { color: theme.colors.textSecondary }]} numberOfLines={2}>
        {product.description}
      </Text>
      <View style={styles.productFooter}>
        <Text style={[styles.productPrice, { color: theme.colors.primary }]}>
          ${product.price.toFixed(2)}
        </Text>
        <TouchableOpacity
          style={[styles.addButton, { backgroundColor: product.inStock ? theme.colors.primary : theme.colors.textSecondary }]}
          onPress={onAddToCart}
          disabled={!product.inStock}
        >
          <Text style={styles.addButtonText}>
            {product.inStock ? 'Add to Cart' : 'Out of Stock'}
          </Text>
        </TouchableOpacity>
      </View>
      <View style={styles.ratingContainer}>
        <Text style={[styles.rating, { color: theme.colors.textSecondary }]}>
          ⭐ {product.rating} ({product.reviews} reviews)
        </Text>
      </View>
    </View>
  </TouchableOpacity>
));

const ProductsScreen = () => {
  const navigation = useNavigation<ProductsScreenNavigationProp>();
  const dispatch = useAppDispatch();
  const theme = useAppSelector((state) => state.theme.theme);
  
  const [searchQuery, setSearchQuery] = useState('');
  // const [isSearching, setIsSearching] = useState(false);

  const {
    data: infiniteData,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    refetch,
    isRefetching,
  } = useInfiniteProducts(10);

  const {
    data: searchResults,
    isLoading: isSearchLoading,
  } = useSearchProducts(searchQuery);

  const products = useMemo(() => {
    if (searchQuery.length > 2 && searchResults) {
      return searchResults;
    }
    if (infiniteData) {
      return infiniteData.pages.flatMap(page => page.products);
    }
    return [];
  }, [infiniteData, searchResults, searchQuery]);

  const handleProductPress = useCallback((productId: string) => {
    navigation.navigate('ProductDetails', { productId });
  }, [navigation]);

  const handleAddToCart = useCallback((product: Product) => {
    if (product.inStock) {
      dispatch(addToCart(product));
      Alert.alert('Success', `${product.name} added to cart!`);
    }
  }, [dispatch]);

  const handleRefresh = useCallback(() => {
    refetch();
  }, [refetch]);

  const handleLoadMore = useCallback(() => {
    if (hasNextPage && !isFetchingNextPage && searchQuery.length <= 2) {
      fetchNextPage();
    }
  }, [hasNextPage, isFetchingNextPage, fetchNextPage, searchQuery]);

  const handleSearch = useCallback((text: string) => {
    setSearchQuery(text);
    // setIsSearching(text.length > 2);
  }, []);

  const toggleThemeHandler = useCallback(() => {
    dispatch(toggleTheme());
  }, [dispatch]);

  const renderProduct = useCallback(({ item }: { item: Product }) => (
    <ProductItem
      product={item}
      onPress={() => handleProductPress(item.id)}
      onAddToCart={() => handleAddToCart(item)}
      theme={theme}
    />
  ), [handleProductPress, handleAddToCart, theme]);

  const renderFooter = useCallback(() => {
    if (!isFetchingNextPage || searchQuery.length > 2) return null;
    return (
      <View style={styles.footerLoader}>
        <ActivityIndicator size="small" color={theme.colors.primary} />
      </View>
    );
  }, [isFetchingNextPage, theme.colors.primary, searchQuery]);

  const keyExtractor = useCallback((item: Product) => item.id, []);

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Header with search and theme toggle */}
      <View style={[styles.header, { backgroundColor: theme.colors.surface, borderBottomColor: theme.colors.border }]}>
        <TextInput
          style={[styles.searchInput, { 
            backgroundColor: theme.colors.background, 
            color: theme.colors.text,
            borderColor: theme.colors.border 
          }]}
          placeholder="Search products..."
          placeholderTextColor={theme.colors.textSecondary}
          value={searchQuery}
          onChangeText={handleSearch}
        />
        <TouchableOpacity style={styles.themeButton} onPress={toggleThemeHandler}>
          <Text style={{ fontSize: 20 }}>🌙</Text>
        </TouchableOpacity>
      </View>

      {/* Product List */}
      <FlatList
        data={products}
        renderItem={renderProduct}
        keyExtractor={keyExtractor}
        numColumns={1}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}
        refreshControl={
          <RefreshControl
            refreshing={isRefetching}
            onRefresh={handleRefresh}
            colors={[theme.colors.primary]}
            tintColor={theme.colors.primary}
          />
        }
        ListFooterComponent={renderFooter}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        removeClippedSubviews={true}
        maxToRenderPerBatch={10}
        windowSize={10}
      />

      {/* Search Loading Indicator */}
      {isSearchLoading && (
        <View style={styles.searchLoader}>
          <ActivityIndicator size="small" color={theme.colors.primary} />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
  },
  searchInput: {
    flex: 1,
    height: 40,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    marginRight: 12,
  },
  themeButton: {
    padding: 8,
  },
  listContainer: {
    padding: 16,
  },
  productItem: {
    flexDirection: 'row',
    marginBottom: 16,
    borderRadius: 12,
    padding: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  productImage: {
    width: 100,
    height: 100,
    borderRadius: 8,
    marginRight: 12,
  },
  productInfo: {
    flex: 1,
    justifyContent: 'space-between',
  },
  productName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  productDescription: {
    fontSize: 14,
    marginBottom: 8,
  },
  productFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  productPrice: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  addButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  addButtonText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  ratingContainer: {
    marginTop: 4,
  },
  rating: {
    fontSize: 12,
  },
  footerLoader: {
    padding: 20,
    alignItems: 'center',
  },
  searchLoader: {
    position: 'absolute',
    top: 80,
    right: 16,
  },
});

export default ProductsScreen;