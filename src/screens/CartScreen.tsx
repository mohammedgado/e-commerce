import React, { useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Image,
  Alert,
} from 'react-native';
import { useAppSelector, useAppDispatch } from '../store';
import { removeFromCart, updateQuantity, clearCart } from '../store/cartSlice';
import { CartItem } from '../types';
import { getImageSource } from '../utils/imageUtils';

interface CartItemComponentProps {
  item: CartItem;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemove: (productId: string) => void;
  theme: any;
}

const CartItemComponent = React.memo<CartItemComponentProps>(
  ({ item, onUpdateQuantity, onRemove, theme }) => {
    const handleQuantityChange = useCallback((delta: number) => {
      const newQuantity = item.quantity + delta;
      if (newQuantity > 0) {
        onUpdateQuantity(item.product.id, newQuantity);
      } else {
        onRemove(item.product.id);
      }
    }, [item.quantity, item.product.id, onUpdateQuantity, onRemove]);

    const itemTotal = item.product.price * item.quantity;

    return (
      <View style={[styles.cartItem, { backgroundColor: theme.colors.surface }]}>
        <Image
          source={getImageSource(item.product.image)}
          style={styles.productImage}
          resizeMode="cover"
        />
        
        <View style={styles.productInfo}>
          <Text style={[styles.productName, { color: theme.colors.text }]} numberOfLines={2}>
            {item.product.name}
          </Text>
          <Text style={[styles.productPrice, { color: theme.colors.primary }]}>
            ${item.product.price.toFixed(2)} each
          </Text>
          <Text style={[styles.itemTotal, { color: theme.colors.text }]}>
            Total: ${itemTotal.toFixed(2)}
          </Text>
        </View>

        <View style={styles.quantityContainer}>
          <TouchableOpacity
            style={[styles.quantityButton, { backgroundColor: theme.colors.border }]}
            onPress={() => handleQuantityChange(-1)}
          >
            <Text style={[styles.quantityButtonText, { color: theme.colors.text }]}>-</Text>
          </TouchableOpacity>
          
          <Text style={[styles.quantity, { color: theme.colors.text }]}>
            {item.quantity}
          </Text>
          
          <TouchableOpacity
            style={[styles.quantityButton, { backgroundColor: theme.colors.primary }]}
            onPress={() => handleQuantityChange(1)}
          >
            <Text style={styles.quantityButtonText}>+</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.removeButton}
          onPress={() => onRemove(item.product.id)}
        >
          <Text style={[styles.removeButtonText, { color: theme.colors.error }]}>🗑️</Text>
        </TouchableOpacity>
      </View>
    );
  }
);

const CartScreen = () => {
  const dispatch = useAppDispatch();
  const theme = useAppSelector((state) => state.theme.theme);
  const cart = useAppSelector((state) => state.cart);

  const handleUpdateQuantity = useCallback((productId: string, quantity: number) => {
    dispatch(updateQuantity({ productId, quantity }));
  }, [dispatch]);

  const handleRemoveItem = useCallback((productId: string) => {
    Alert.alert(
      'Remove Item',
      'Are you sure you want to remove this item from cart?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Remove', 
          style: 'destructive',
          onPress: () => dispatch(removeFromCart(productId))
        },
      ]
    );
  }, [dispatch]);

  const handleClearCart = useCallback(() => {
    Alert.alert(
      'Clear Cart',
      'Are you sure you want to remove all items from cart?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Clear All', 
          style: 'destructive',
          onPress: () => dispatch(clearCart())
        },
      ]
    );
  }, [dispatch]);

  const handleCheckout = useCallback(() => {
    Alert.alert(
      'Checkout',
      `Proceed to checkout with ${cart.itemCount} items for $${cart.total.toFixed(2)}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Checkout', 
          onPress: () => {
            // In a real app, this would navigate to checkout
            Alert.alert('Success', 'Order placed successfully!');
            dispatch(clearCart());
          }
        },
      ]
    );
  }, [cart.itemCount, cart.total, dispatch]);

  const renderCartItem = useCallback(({ item }: { item: CartItem }) => (
    <CartItemComponent
      item={item}
      onUpdateQuantity={handleUpdateQuantity}
      onRemove={handleRemoveItem}
      theme={theme}
    />
  ), [handleUpdateQuantity, handleRemoveItem, theme]);

  const keyExtractor = useCallback((item: CartItem) => item.id, []);

  if (cart.items.length === 0) {
    return (
      <View style={[styles.emptyContainer, { backgroundColor: theme.colors.background }]}>
        <Text style={[styles.emptyText, { color: theme.colors.textSecondary }]}>
          🛒
        </Text>
        <Text style={[styles.emptyTitle, { color: theme.colors.text }]}>
          Your cart is empty
        </Text>
        <Text style={[styles.emptySubtitle, { color: theme.colors.textSecondary }]}>
          Add some products to get started
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: theme.colors.surface, borderBottomColor: theme.colors.border }]}>
        <Text style={[styles.headerTitle, { color: theme.colors.text }]}>
          Shopping Cart ({cart.itemCount} items)
        </Text>
        <TouchableOpacity onPress={handleClearCart}>
          <Text style={[styles.clearText, { color: theme.colors.error }]}>Clear All</Text>
        </TouchableOpacity>
      </View>

      {/* Cart Items */}
      <FlatList
        data={cart.items}
        renderItem={renderCartItem}
        keyExtractor={keyExtractor}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />

      {/* Cart Summary */}
      <View style={[styles.summaryContainer, { 
        backgroundColor: theme.colors.surface,
        borderTopColor: theme.colors.border 
      }]}>
        <View style={styles.summaryRow}>
          <Text style={[styles.summaryLabel, { color: theme.colors.text }]}>
            Items ({cart.itemCount}):
          </Text>
          <Text style={[styles.summaryValue, { color: theme.colors.text }]}>
            ${cart.total.toFixed(2)}
          </Text>
        </View>
        
        <View style={styles.summaryRow}>
          <Text style={[styles.summaryLabel, { color: theme.colors.text }]}>
            Shipping:
          </Text>
          <Text style={[styles.summaryValue, { color: theme.colors.success }]}>
            FREE
          </Text>
        </View>
        
        <View style={[styles.totalRow, { borderTopColor: theme.colors.border }]}>
          <Text style={[styles.totalLabel, { color: theme.colors.text }]}>
            Total:
          </Text>
          <Text style={[styles.totalValue, { color: theme.colors.primary }]}>
            ${cart.total.toFixed(2)}
          </Text>
        </View>

        <TouchableOpacity
          style={[styles.checkoutButton, { backgroundColor: theme.colors.primary }]}
          onPress={handleCheckout}
        >
          <Text style={styles.checkoutButtonText}>
            Proceed to Checkout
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
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 16,
    textAlign: 'center',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  clearText: {
    fontSize: 16,
    fontWeight: '500',
  },
  listContainer: {
    padding: 16,
  },
  cartItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    marginBottom: 12,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  productImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 12,
  },
  productInfo: {
    flex: 1,
    marginRight: 12,
  },
  productName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  productPrice: {
    fontSize: 14,
    marginBottom: 4,
  },
  itemTotal: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 12,
  },
  quantityButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantityButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
  },
  quantity: {
    fontSize: 16,
    fontWeight: 'bold',
    marginHorizontal: 12,
    minWidth: 20,
    textAlign: 'center',
  },
  removeButton: {
    padding: 8,
  },
  removeButtonText: {
    fontSize: 20,
  },
  summaryContainer: {
    padding: 20,
    borderTopWidth: 1,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  summaryLabel: {
    fontSize: 16,
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: '500',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 12,
    marginBottom: 20,
    borderTopWidth: 1,
  },
  totalLabel: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  totalValue: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  checkoutButton: {
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  checkoutButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default CartScreen;