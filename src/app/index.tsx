import { globalStyles } from "@/styles/global";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Spacing } from "@/constants/theme";
import { StyleSheet, View } from "react-native";

export default function HomeScreen() {
  return (
    <View style={globalStyles.container}>
      <ThemedText type="title" style={globalStyles.title}>
        Home
      </ThemedText>
      <ThemedView type="backgroundElement" style={styles.card}>
        <ThemedText type="smallBold">Welcome to the App</ThemedText>
        <ThemedText type="small" themeColor="textSecondary">
          This is the main screen with global styles applied.
        </ThemedText>
      </ThemedView>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: Spacing.three,
    borderRadius: Spacing.three,
    gap: Spacing.two,
    width: "90%",
    alignItems: "center",
  },
});
