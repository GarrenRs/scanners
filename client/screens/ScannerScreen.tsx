import React, { useState, useEffect, useRef } from "react";
import { StyleSheet, View, Platform, Linking, Pressable } from "react-native";
import { CameraView, useCameraPermissions, BarcodeScanningResult } from "expo-camera";
import * as Haptics from "expo-haptics";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation, useIsFocused } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from "react-native-reanimated";
import { Feather } from "@expo/vector-icons";

import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { Button } from "@/components/Button";
import { RootStackParamList } from "@/navigation/RootStackNavigator";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";

type NavigationProp = NativeStackNavigationProp<RootStackParamList, "Scanner">;

export default function ScannerScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [hasScanned, setHasScanned] = useState(false);
  const navigation = useNavigation<NavigationProp>();
  const insets = useSafeAreaInsets();
  const { theme, isDark } = useTheme();
  const isFocused = useIsFocused();
  const scannerOpacity = useSharedValue(0.7);

  useEffect(() => {
    scannerOpacity.value = withRepeat(
      withTiming(1, { duration: 1500, easing: Easing.inOut(Easing.ease) }),
      -1,
      true
    );
  }, []);

  useEffect(() => {
    if (isFocused) {
      setHasScanned(false);
    }
  }, [isFocused]);

  const animatedFrameStyle = useAnimatedStyle(() => ({
    opacity: scannerOpacity.value,
  }));

  const handleBarcodeScanned = async (result: BarcodeScanningResult) => {
    if (hasScanned) return;
    
    setHasScanned(true);
    
    try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    } catch (e) {
    }

    navigation.navigate("Result", {
      data: result.data,
      type: result.type,
    });
  };

  const handleOpenSettings = async () => {
    if (Platform.OS !== "web") {
      try {
        await Linking.openSettings();
      } catch (error) {
      }
    }
  };

  if (!permission) {
    return (
      <ThemedView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ThemedText type="body">Loading camera...</ThemedText>
        </View>
      </ThemedView>
    );
  }

  if (!permission.granted) {
    if (permission.status === "denied" && !permission.canAskAgain) {
      return (
        <ThemedView style={[styles.container, styles.permissionContainer]}>
          <View style={[styles.permissionContent, { paddingTop: insets.top + Spacing.xl }]}>
            <View style={[styles.iconContainer, { backgroundColor: theme.backgroundSecondary }]}>
              <Feather name="camera-off" size={64} color={theme.textSecondary} />
            </View>
            <ThemedText type="h3" style={styles.permissionTitle}>
              Camera Access Required
            </ThemedText>
            <ThemedText
              type="body"
              style={[styles.permissionMessage, { color: theme.textSecondary }]}
            >
              This app needs camera access to scan barcodes and QR codes
            </ThemedText>
            {Platform.OS !== "web" ? (
              <Button onPress={handleOpenSettings} style={styles.settingsButton}>
                Open Settings
              </Button>
            ) : null}
            <ThemedText
              type="small"
              style={[styles.permissionHint, { color: theme.textSecondary }]}
            >
              You can enable camera access in your device settings
            </ThemedText>
          </View>
        </ThemedView>
      );
    }

    return (
      <ThemedView style={[styles.container, styles.permissionContainer]}>
        <View style={[styles.permissionContent, { paddingTop: insets.top + Spacing.xl }]}>
          <View style={[styles.iconContainer, { backgroundColor: theme.backgroundSecondary }]}>
            <Feather name="camera" size={64} color={theme.primary} />
          </View>
          <ThemedText type="h3" style={styles.permissionTitle}>
            Enable Camera
          </ThemedText>
          <ThemedText
            type="body"
            style={[styles.permissionMessage, { color: theme.textSecondary }]}
          >
            ScanCode needs camera access to scan barcodes and QR codes
          </ThemedText>
          <Button onPress={requestPermission} style={styles.settingsButton}>
            Allow Camera Access
          </Button>
        </View>
      </ThemedView>
    );
  }

  return (
    <View style={styles.container}>
      {isFocused ? (
        <CameraView
          style={StyleSheet.absoluteFill}
          facing="back"
          barcodeScannerSettings={{
            barcodeTypes: [
              "qr",
              "ean13",
              "ean8",
              "upc_a",
              "upc_e",
              "code128",
              "code39",
              "code93",
              "codabar",
              "itf14",
              "pdf417",
              "aztec",
              "datamatrix",
            ],
          }}
          onBarcodeScanned={hasScanned ? undefined : handleBarcodeScanned}
        />
      ) : null}

      <View style={styles.overlay}>
        <View style={[styles.topOverlay, { paddingTop: insets.top + Spacing.lg }]}>
          <View style={styles.headerContainer}>
            <Feather name="maximize" size={24} color="#FFFFFF" />
            <ThemedText
              type="body"
              style={styles.appTitle}
              lightColor="#FFFFFF"
              darkColor="#FFFFFF"
            >
              ScanCode
            </ThemedText>
          </View>
        </View>

        <View style={styles.centerRow}>
          <View style={styles.sideOverlay} />
          <Animated.View style={[styles.scanFrame, animatedFrameStyle]}>
            <View style={[styles.corner, styles.topLeft]} />
            <View style={[styles.corner, styles.topRight]} />
            <View style={[styles.corner, styles.bottomLeft]} />
            <View style={[styles.corner, styles.bottomRight]} />
          </Animated.View>
          <View style={styles.sideOverlay} />
        </View>

        <View style={[styles.bottomOverlay, { paddingBottom: insets.bottom + Spacing.xl }]}>
          <ThemedText
            type="body"
            style={styles.hintText}
            lightColor="#FFFFFF"
            darkColor="#FFFFFF"
          >
            Point camera at barcode
          </ThemedText>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000000",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  permissionContainer: {
    backgroundColor: undefined,
  },
  permissionContent: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: Spacing.xl,
  },
  iconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: Spacing.xl,
  },
  permissionTitle: {
    textAlign: "center",
    marginBottom: Spacing.md,
  },
  permissionMessage: {
    textAlign: "center",
    marginBottom: Spacing.xl,
  },
  permissionHint: {
    textAlign: "center",
    marginTop: Spacing.lg,
  },
  settingsButton: {
    width: "100%",
    maxWidth: 280,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
  },
  topOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "flex-start",
    alignItems: "center",
  },
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  appTitle: {
    fontWeight: "600",
    textShadowColor: "rgba(0, 0, 0, 0.5)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  centerRow: {
    flexDirection: "row",
    height: 250,
  },
  sideOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  scanFrame: {
    width: 250,
    height: 250,
    position: "relative",
  },
  corner: {
    position: "absolute",
    width: 30,
    height: 30,
    borderColor: "#FFFFFF",
    borderWidth: 3,
  },
  topLeft: {
    top: 0,
    left: 0,
    borderRightWidth: 0,
    borderBottomWidth: 0,
    borderTopLeftRadius: BorderRadius.xs,
  },
  topRight: {
    top: 0,
    right: 0,
    borderLeftWidth: 0,
    borderBottomWidth: 0,
    borderTopRightRadius: BorderRadius.xs,
  },
  bottomLeft: {
    bottom: 0,
    left: 0,
    borderRightWidth: 0,
    borderTopWidth: 0,
    borderBottomLeftRadius: BorderRadius.xs,
  },
  bottomRight: {
    bottom: 0,
    right: 0,
    borderLeftWidth: 0,
    borderTopWidth: 0,
    borderBottomRightRadius: BorderRadius.xs,
  },
  bottomOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  hintText: {
    textShadowColor: "rgba(0, 0, 0, 0.5)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
});
