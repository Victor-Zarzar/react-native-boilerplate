import { Stack } from "expo-router";
import { useTranslation } from "react-i18next";
import { useStackOptions } from "@/shared/hooks/use-stack-options";

export default function SettingsLayout() {
	const { t } = useTranslation();
	const screenOptions = useStackOptions();

	return (
		<Stack screenOptions={screenOptions}>
			<Stack.Screen
				name="index"
				options={{
					title: t("tabs.settings"),
				}}
			/>
		</Stack>
	);
}
