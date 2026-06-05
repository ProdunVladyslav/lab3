import { ThemedText } from "./themed-text";
import { ThemedView } from "./themed-view";
import { Spacing } from "@/constants/theme";
import { StyleSheet, useWindowDimensions } from "react-native";

type GoodProps = {
  name: string;
  description: string;
  price: number;
};

const Good = ({ name, description, price }: GoodProps) => {
  const { width } = useWindowDimensions();
  return (
    <ThemedView type="backgroundElement" style={[styles.card, { width: width - 32 }]}>
      <ThemedView style={styles.row}>
        <ThemedText type="smallBold">{name}</ThemedText>
        <ThemedText type="smallBold" themeColor="textSecondary">
          ${price.toFixed(2)}
        </ThemedText>
      </ThemedView>
      <ThemedText type="small" themeColor="textSecondary">
        {description}
      </ThemedText>
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: Spacing.three,
    borderRadius: Spacing.three,
    gap: Spacing.two,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
});

export default Good;
