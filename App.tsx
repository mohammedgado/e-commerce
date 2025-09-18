/**
 * E-commerce Shopping App
 * React Native with Redux Toolkit, React Query, and React Navigation
 */

import React from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import { QueryClientProvider } from '@tanstack/react-query';
import { store } from './src/store';
import { queryClient } from './src/utils/queryClient';
import { useStoragePersistence } from './src/hooks/useStoragePersistence';
import { useAppSelector } from './src/store';
import AppNavigator from './src/navigation/AppNavigator';

// App content component that has access to Redux store
function AppContent() {
  const isDarkMode = useAppSelector((state) => state.theme.isDarkMode);
  
  // Initialize storage persistence
  useStoragePersistence();

  return (
    <>
      <StatusBar 
        barStyle={isDarkMode ? 'light-content' : 'dark-content'} 
        backgroundColor={isDarkMode ? '#000000' : '#FFFFFF'}
      />
      <AppNavigator />
    </>
  );
}

function App() {
  return (
    <SafeAreaProvider>
      <Provider store={store}>
        <QueryClientProvider client={queryClient}>
          <AppContent />
        </QueryClientProvider>
      </Provider>
    </SafeAreaProvider>
  );
}

export default App;
