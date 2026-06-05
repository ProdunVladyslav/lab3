import { Colors, Fonts, Spacing } from "@/constants/theme";
import { StyleSheet } from "react-native";

export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    padding: Spacing.four,
    backgroundColor: Colors.light.background,
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    fontSize: 16,
    color: Colors.light.text,
    fontFamily: Fonts.sans,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: Spacing.three,
    color: Colors.light.text,
    fontFamily: Fonts.sans,
  },
});
