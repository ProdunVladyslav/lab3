import { globalStyles } from "@/styles/global";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Spacing } from "@/constants/theme";
import { StyleSheet, View, Image } from "react-native";

export default function ProfileScreen() {
  return (
    <View style={globalStyles.container}>
      <ThemedText type="title" style={globalStyles.title}>
        Profile
      </ThemedText>
      <View style={styles.avatarContainer}>
        <Image
          source={{ uri: "https://i.pravatar.cc/150?img=12" }}
          style={styles.avatar}
        />
      </View>
      <ThemedText type="subtitle">John Doe</ThemedText>
      <ThemedText type="small" themeColor="textSecondary">
        john.doe@example.com
      </ThemedText>
      <ThemedView type="backgroundElement" style={styles.infoCard}>
        <ThemedText type="smallBold">Bio</ThemedText>
        <ThemedText type="small" themeColor="textSecondary">
          React Native developer passionate about building beautiful apps.
        </ThemedText>
      </ThemedView>
    </View>
  );
}

const styles = StyleSheet.create({
  avatarContainer: {
    marginBottom: Spacing.three,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },
  infoCard: {
    padding: Spacing.three,
    borderRadius: Spacing.three,
    gap: Spacing.two,
    width: "90%",
    marginTop: Spacing.four,
    alignItems: "center",
  },
});
