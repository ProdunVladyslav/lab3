import Good from "@/components/good";
import { globalStyles } from "@/styles/global";
import { StyleSheet, Text, View } from "react-native";

const MarketplaceScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={globalStyles.title}>Marketplace</Text>
      <Good
        name="Sample Product"
        description="This is a sample product description."
        price={19.99}
      />
      <Good
        name="Another Product"
        description="This is another product description."
        price={29.99}
      />
      <Good
        name="Third Product"
        description="This is a third product description."
        price={39.99}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    flexDirection: "column",
    justifyContent: "center",
  },
});

export default MarketplaceScreen;
