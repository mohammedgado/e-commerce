# SoftxpertTask - E-commerce Shopping App

A modern, performant e-commerce shopping app built with React Native, featuring product browsing, cart management, and dark mode support.

![React Native](https://img.shields.io/badge/React%20Native-0.81.4-blue.svg)
![Redux Toolkit](https://img.shields.io/badge/Redux%20Toolkit-Latest-purple.svg)
![React Query](https://img.shields.io/badge/React%20Query-Latest-green.svg)

## Features

- 🛍️ **Product Catalog**: Browse products with optimized FlatList and pull-to-refresh
- 🔍 **Search**: Real-time search with debounced input
- 📱 **Product Details**: Detailed view with image carousel and specifications
- 🛒 **Shopping Cart**: Add/remove items with quantity management
- 💾 **Persistent Storage**: Cart data persists between app sessions
- 🌙 **Dark Mode**: Switch between light and dark themes
- ⚡ **Performance Optimized**: Lazy loading, image caching, and memoization
- 📱 **Responsive Design**: Works on various screen sizes

## Architecture

### Technology Stack

- **React Native 0.81.4**: Core framework for cross-platform mobile development
- **Redux Toolkit**: State management for cart and theme
- **React Query (@tanstack/react-query)**: Server state management and caching
- **React Navigation**: Navigation between screens
- **AsyncStorage**: Local data persistence
- **TypeScript**: Type safety and better development experience

### Why These Technologies?

1. **Redux Toolkit**: Chosen over Context API for complex state management needs, providing predictable state updates and excellent DevTools support.

2. **React Query**: Handles server state management, caching, background updates, and loading states automatically, reducing boilerplate code.

3. **React Navigation**: De facto standard for React Native navigation with excellent performance and customization options.

4. **TypeScript**: Ensures type safety, better IDE support, and reduces runtime errors.

5. **No Expo**: Built with React Native CLI to demonstrate deeper React Native knowledge without heavy framework dependencies.

### Project Structure

```
src/
├── components/          # Reusable UI components
│   └── OptimizedImage.tsx
├── hooks/              # Custom React hooks
│   ├── useProducts.ts  # React Query hooks for products
│   └── useStoragePersistence.ts
├── navigation/         # Navigation configuration
│   └── AppNavigator.tsx
├── screens/           # Screen components
│   ├── ProductsScreen.tsx
│   ├── ProductDetailsScreen.tsx
│   └── CartScreen.tsx
├── services/          # API services and mock data
│   └── productService.ts
├── store/             # Redux store configuration
│   ├── index.ts
│   ├── cartSlice.ts
│   └── themeSlice.ts
├── theme/             # Theme configuration
│   └── themes.ts
├── types/             # TypeScript type definitions
│   └── index.ts
└── utils/             # Utility functions
    ├── queryClient.ts
    └── performance.ts
```

## Setup Instructions

### Prerequisites

- Node.js (v20 or higher)
- React Native development environment
- Android Studio (for Android development)
- Xcode (for iOS development, macOS only)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd SoftxpertTask
   ```

2. **Install dependencies**
   ```bash
   npm install --legacy-peer-deps
   ```

3. **Install iOS dependencies** (iOS only)
   ```bash
   cd ios && pod install && cd ..
   ```

4. **Fix Android NDK issue** (if encountered)
   - Open Android Studio
   - Go to Tools > SDK Manager > SDK Tools
   - Install/reinstall "NDK (Side by side)" and "CMake"

### Running the App

#### Android
```bash
npm run android
```

#### iOS (macOS only)
```bash
npm run ios
```

#### Start Metro bundler (if not started automatically)
```bash
npm start
```

## Performance Optimizations

### Implemented Optimizations

1. **FlatList Performance**
   - `removeClippedSubviews={true}`: Unmounts off-screen items
   - `maxToRenderPerBatch={10}`: Limits items rendered per batch
   - `windowSize={10}`: Controls virtual scrolling window
   - `getItemLayout`: Pre-calculated item dimensions (where applicable)

2. **Image Optimization**
   - Custom `OptimizedImage` component with loading states
   - Image preloading for better UX
   - Error handling for failed image loads

3. **Memory Management**
   - React.memo for component memoization
   - useCallback for function memoization
   - useMemo for expensive calculations
   - Proper cleanup in useEffect hooks

4. **Search Optimization**
   - Debounced search input (300ms delay)
   - Conditional queries (only search with 3+ characters)
   - React Query caching for search results

5. **State Management**
   - Normalized state structure
   - Efficient Redux selectors
   - Minimal re-renders with proper memoization

### Performance Testing

The app includes several performance features that can be monitored:

- **Search Performance**: Type quickly in the search box to see debouncing in action
- **Scroll Performance**: Scroll through the product list to test FlatList optimizations
- **Image Loading**: Watch optimized image loading with placeholders
- **State Updates**: Add/remove cart items to see efficient state updates

## Features Deep Dive

### Product Catalog
- Infinite scrolling with React Query's `useInfiniteQuery`
- Pull-to-refresh functionality
- Optimized FlatList rendering for large datasets
- Real-time search with debounced input
- Theme toggle button in header

### Product Details
- Image carousel with dot indicators
- Detailed product specifications
- Add to cart functionality with stock validation
- Responsive layout for different screen sizes

### Shopping Cart
- Persistent cart storage with AsyncStorage
- Quantity management with +/- buttons
- Remove individual items or clear entire cart
- Total calculation with real-time updates
- Empty cart state with helpful messaging

### Dark Mode
- System-wide theme switching
- Persistent theme preference
- Smooth theme transitions
- Consistent styling across all screens

## Mock API

The app uses a comprehensive mock API that simulates real-world scenarios:

- **8 different products** with realistic data
- **Network delays** (500-800ms) to simulate real API calls
- **Product images** using placeholder service
- **Detailed specifications** for each product
- **Stock status** and ratings simulation

## State Management

### Redux Store Structure

```typescript
{
  cart: {
    items: CartItem[],
    total: number,
    itemCount: number
  },
  theme: {
    isDarkMode: boolean,
    theme: Theme
  }
}
```

### React Query Cache

- **Products**: 5-minute stale time, 10-minute cache time
- **Search Results**: 2-minute stale time
- **Individual Products**: 10-minute stale time
- **Automatic background refetching** for fresh data

## Testing

### Running Tests

```bash
npm test
```

### Test Coverage

The app includes comprehensive test coverage for:
- Redux reducers and actions
- React Query hooks
- Utility functions
- Component rendering and interactions

## Development

### Code Quality

- **ESLint**: Configured with React Native preset
- **TypeScript**: Strict type checking enabled
- **Prettier**: Code formatting (already configured)

### Development Scripts

```bash
npm run android          # Run on Android
npm run ios             # Run on iOS
npm run start           # Start Metro bundler
npm run test            # Run tests
npm run lint            # Run ESLint
```

## Troubleshooting

### Common Issues

1. **Android NDK Error**
   - Solution: Reinstall NDK through Android Studio SDK Manager

2. **Metro bundler issues**
   - Solution: `npx react-native start --reset-cache`

3. **iOS build fails**
   - Solution: `cd ios && pod install && cd ..`

4. **Dependencies conflicts**
   - Solution: Use `--legacy-peer-deps` flag with npm install

### Performance Issues

If you experience performance issues:

1. Enable JS debugging in React Native
2. Use Flipper for performance profiling
3. Check React Query DevTools for cache behavior
4. Monitor Redux state changes with Redux DevTools

## Future Enhancements

Potential improvements for production use:

- **Authentication**: User login and registration
- **Payment Integration**: Stripe or similar payment processing
- **Push Notifications**: Order updates and promotions
- **Offline Support**: Better offline experience with React Query
- **Analytics**: User behavior tracking
- **Testing**: More comprehensive test coverage
- **Performance**: Additional optimizations based on profiling

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is created for educational purposes as part of the Softxpert technical assessment.

---

**Built with ❤️ using React Native CLI (no Expo) to demonstrate deep React Native expertise and architectural skills.**