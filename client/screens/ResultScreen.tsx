import React, { useEffect } from "react";
import { StyleSheet, View, Pressable, Share, Platform, ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation, useRoute, RouteProp } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import * as Clipboard from "expo-clipboard";
import * as Linking from "expo-linking";
import * as Haptics from "expo-haptics";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  Easing,
} from "react-native-reanimated";
import { Feather } from "@expo/vector-icons";

import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { RootStackParamList } from "@/navigation/RootStackNavigator";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius, Shadows, Typography } from "@/constants/theme";
import { isValidUrl, formatBarcodeType, ensureHttps } from "@/lib/utils";

type NavigationProp = NativeStackNavigationProp<RootStackParamList, "Result">;
type RouteProps = RouteProp<RootStackParamList, "Result">;

export default function ResultScreen() {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProps>();
  const insets = useSafeAreaInsets();
  const { theme, isDark } = useTheme();

  const { data, type } = route.params;
  const hasUrl = isValidUrl(data);
  const formattedType = formatBarcodeType(type);

  const cardOpacity = useSharedValue(0);
  const cardTranslateY = useSharedValue(30);

  useEffect(() => {
    cardOpacity.value = withDelay(
      200,
      withTiming(1, { duration: 300, easing: Easing.out(Easing.ease) })
    );
    cardTranslateY.value = withDelay(
      200,
      withTiming(0, { duration: 300, easing: Easing.out(Easing.ease) })
    );
  }, []);

  const animatedCardStyle = useAnimatedStyle(() => ({
    opacity: cardOpacity.value,
    transform: [{ translateY: cardTranslateY.value }],
  }));

  const handleClose = () => {
    navigation.goBack();
  };

  const handleCopy = async () => {
    try {
      await Clipboard.setStringAsync(data);
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } catch (e) {
    }
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: data,
      });
    } catch (e) {
    }
  };

  const handleOpenUrl = async () => {
    if (hasUrl) {
      try {
        const urlToOpen = ensureHttps(data);
        await Linking.openURL(urlToOpen);
      } catch (e) {
      }
    }
  };

  const handleScanAgain = () => {
    navigation.goBack();
  };

  return (
    <ThemedView style={styles.container}>
      <View style={[styles.header, { paddingTop: insets.top + Spacing.md }]}>
        <Pressable
          onPress={handleClose}
          style={({ pressed }) => [
            styles.closeButton,
            { backgroundColor: theme.backgroundSecondary, opacity: pressed ? 0.6 : 1 },
          ]}
          hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
        >
          <Feather name="x" size={24} color={theme.text} />
        </Pressable>
        <ThemedText type="h4" style={styles.headerTitle}>
          Scan Result
        </ThemedText>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.content,
          { paddingBottom: insets.bottom + Spacing.xl },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View
          style={[
            styles.card,
            {
              backgroundColor: theme.cardBackground,
              ...(isDark ? {} : Shadows.card),
            },
            animatedCardStyle,
          ]}
        >
          <ThemedText
            type="caption"
            style={[styles.typeLabel, { color: theme.textSecondary }]}
          >
            {formattedType.toUpperCase()}
          </ThemedText>

          <ThemedText type="body" style={styles.dataText} selectable>
            {data}
          </ThemedText>

          <View style={styles.actionsRow}>
            <ActionButton
              icon="clipboard"
              label="Copy"
              onPress={handleCopy}
              theme={theme}
              isDark={isDark}
            />
            <ActionButton
              icon="share"
              label="Share"
              onPress={handleShare}
              theme={theme}
              isDark={isDark}
            />
            {hasUrl ? (
              <ActionButton
                icon="external-link"
                label="Open"
                onPress={handleOpenUrl}
                theme={theme}
                isDark={isDark}
              />
            ) : null}
          </View>

          <Pressable
            onPress={handleScanAgain}
            style={({ pressed }) => [
              styles.scanAgainButton,
              {
                backgroundColor: pressed ? theme.primaryPressed : theme.primary,
              },
              isDark ? {} : Shadows.button,
            ]}
          >
            <Feather name="camera" size={20} color="#FFFFFF" style={styles.scanAgainIcon} />
            <ThemedText
              type="button"
              style={styles.scanAgainText}
              lightColor="#FFFFFF"
              darkColor="#FFFFFF"
            >
              Scan Again
            </ThemedText>
          </Pressable>
        </Animated.View>
      </ScrollView>
    </ThemedView>
  );
}

interface ActionButtonProps {
  icon: keyof typeof Feather.glyphMap;
  label: string;
  onPress: () => void;
  theme: any;
  isDark: boolean;
}

function ActionButton({ icon, label, onPress, theme, isDark }: ActionButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.actionButton,
        {
          borderColor: theme.border,
          backgroundColor: pressed ? `${theme.primary}1A` : "transparent",
        },
      ]}
    >
      <Feather name={icon} size={20} color={theme.primary} />
      <ThemedText
        type="small"
        style={[styles.actionLabel, { color: theme.primary }]}
      >
        {label}
      </ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  closeButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
  },
  headerTitle: {
    flex: 1,
    textAlign: "center",
  },
  headerSpacer: {
    width: 44,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing["2xl"],
    alignItems: "center",
  },
  card: {
    width: "100%",
    maxWidth: 400,
    borderRadius: BorderRadius.md,
    padding: Spacing.xl,
  },
  typeLabel: {
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: Spacing.sm,
  },
  dataText: {
    marginBottom: Spacing.xl,
  },
  actionsRow: {
    flexDirection: "row",
    gap: Spacing.md,
    marginBottom: Spacing.lg,
  },
  actionButton: {
    flex: 1,
    height: 44,
    borderRadius: BorderRadius.xs,
    borderWidth: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.xs,
  },
  actionLabel: {
    fontWeight: "500",
  },
  scanAgainButton: {
    height: 50,
    borderRadius: BorderRadius.sm,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  scanAgainIcon: {
    marginRight: Spacing.sm,
  },
  scanAgainText: {
    fontWeight: "600",
  },
});
