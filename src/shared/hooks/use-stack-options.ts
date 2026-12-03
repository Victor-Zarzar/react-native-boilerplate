import { useTheme } from "@react-navigation/native";
import type { NativeStackNavigationOptions } from "expo-router/build/react-navigation/native-stack/types.js";

import { Platform } from "react-native";

export function useStackOptions(): NativeStackNavigationOptions {
	const { colors } = useTheme();

	return {
		headerShown: true,
		headerLargeTitle: true,
		headerLargeTitleShadowVisible: false,
		headerShadowVisible: false,
		headerTransparent: false,
		headerTintColor: colors.text,
		headerTitleStyle: { color: colors.text },
		headerLargeTitleStyle: { color: colors.text },
		headerStyle: { backgroundColor: colors.background },
		headerLargeStyle: { backgroundColor: colors.background },
		contentStyle: { backgroundColor: colors.background },
		animation: Platform.OS === "android" ? "fade_from_bottom" : "simple_push",
	};
}
