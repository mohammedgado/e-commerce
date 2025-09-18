import { useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAppDispatch, useAppSelector } from '../store';
import { loadCartFromStorage } from '../store/cartSlice';
import { setTheme } from '../store/themeSlice';
import { CartItem } from '../types';

const CART_STORAGE_KEY = '@ecommerce_cart';
const THEME_STORAGE_KEY = '@ecommerce_theme';

export const useStoragePersistence = () => {
  const dispatch = useAppDispatch();
  const cart = useAppSelector((state) => state.cart);
  const isDarkMode = useAppSelector((state) => state.theme.isDarkMode);

  // Load data from storage on app start
  useEffect(() => {
    const loadStorageData = async () => {
      try {
        // Load cart
        const cartData = await AsyncStorage.getItem(CART_STORAGE_KEY);
        if (cartData) {
          const parsedCart: CartItem[] = JSON.parse(cartData);
          dispatch(loadCartFromStorage(parsedCart));
        }

        // Load theme preference
        const themeData = await AsyncStorage.getItem(THEME_STORAGE_KEY);
        if (themeData) {
          const isDark = JSON.parse(themeData);
          dispatch(setTheme(isDark));
        }
      } catch (error) {
        console.error('Error loading data from storage:', error);
      }
    };

    loadStorageData();
  }, [dispatch]);

  // Save cart to storage when it changes
  useEffect(() => {
    const saveCart = async () => {
      try {
        await AsyncStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart.items));
      } catch (error) {
        console.error('Error saving cart to storage:', error);
      }
    };

    saveCart();
  }, [cart.items]);

  // Save theme preference when it changes
  useEffect(() => {
    const saveTheme = async () => {
      try {
        await AsyncStorage.setItem(THEME_STORAGE_KEY, JSON.stringify(isDarkMode));
      } catch (error) {
        console.error('Error saving theme to storage:', error);
      }
    };

    saveTheme();
  }, [isDarkMode]);
};