# ScanCode - Barcode & QR Scanner Mobile App

## Overview
ScanCode is a native Expo React Native mobile application for scanning barcodes and QR codes using the device camera. The app is designed for both Android and iOS, ready for submission to the Google Play Store and Apple App Store.

## Current State
- **Version**: 1.0.0
- **Status**: MVP Complete
- **Platform**: Expo React Native (iOS & Android)

## Project Architecture

### Tech Stack
- **Framework**: React Native with Expo SDK
- **Navigation**: React Navigation 7 (Native Stack)
- **Animations**: React Native Reanimated
- **Camera**: expo-camera with barcode scanning
- **Haptics**: expo-haptics for vibration feedback
- **Styling**: StyleSheet with theme system

### File Structure
```
client/
├── App.tsx                 # Main app entry with providers
├── components/
│   ├── Button.tsx          # Animated primary button
│   ├── Card.tsx            # Elevated card component
│   ├── ErrorBoundary.tsx   # Error boundary wrapper
│   ├── ErrorFallback.tsx   # Error fallback UI
│   ├── ThemedText.tsx      # Theme-aware text component
│   └── ThemedView.tsx      # Theme-aware view component
├── constants/
│   └── theme.ts            # Colors, spacing, typography, shadows
├── hooks/
│   ├── useColorScheme.ts   # System color scheme detection
│   ├── useScreenOptions.ts # Navigation screen options
│   └── useTheme.ts         # Theme hook
├── lib/
│   ├── query-client.ts     # API client (for future use)
│   └── utils.ts            # Utility functions (URL detection, barcode formatting)
├── navigation/
│   └── RootStackNavigator.tsx  # Main navigation stack
└── screens/
    ├── ScannerScreen.tsx   # Full-screen camera scanner
    └── ResultScreen.tsx    # Scan result display with actions
```

## Features
1. **Full-screen Camera Scanner**
   - Continuous barcode detection
   - Animated scanning frame with visual feedback
   - Support for: QR, EAN-13, EAN-8, UPC-A, UPC-E, Code128, Code39, PDF417, DataMatrix, Aztec

2. **Scan Result Display**
   - Shows scanned content and barcode type
   - Copy to clipboard action
   - Share via native share sheet
   - Open URL if content is a valid link
   - Scan again button

3. **Camera Permissions**
   - Friendly permission request UI
   - Settings redirect for denied permissions
   - Retry flow

4. **Design**
   - Light and dark mode support
   - iOS Camera-inspired minimal design
   - Smooth animations and transitions
   - Haptic feedback on successful scan

## Recent Changes
- December 2024: Initial MVP implementation

## User Preferences
- No specific preferences recorded yet

## Running the App
1. Start the dev server: `npm run dev`
2. Scan QR code with Expo Go app on your device
3. For web testing, the camera features will be limited

## Building for Stores
- Android: `eas build --platform android`
- iOS: `eas build --platform ios`
