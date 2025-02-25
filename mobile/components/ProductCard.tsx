import { Text, Image, type TextProps, StyleSheet, View } from "react-native";
import { ProductType } from "@/constants/Types";
import { useColorScheme } from "@/hooks/useColorScheme";

export type ThemedTextProps = TextProps & {
  product: ProductType;
};

export function ProductCard({ product }: ThemedTextProps) {
  const colorScheme = useColorScheme();
  return (
    <View
      style={[
        styles.card,
        styles.shadowProp,
        { backgroundColor: colorScheme === "dark" ? "#000" : "#fff" },
      ]}
    >
      <Image source={{ uri: product.picture }} style={styles.pic} />
      <View style={styles.textContainer}>
        <Text
          style={[
            styles.heading,
            { color: colorScheme === "dark" ? "#fff" : "#000" },
          ]}
        >
          {product.name} - {product.price * 100}€
        </Text>
        <Text style={{ color: colorScheme === "dark" ? "#fff" : "#000" }}>
          {product.nutritionalInfo}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  heading: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 13,
  },
  card: {
    flex: 1,
    flexDirection: "row",
    gap: 5,
    backgroundColor: "white",
    borderRadius: 8,
    width: "100%",
    marginVertical: 10,
    overflow: "hidden",
  },
  shadowProp: {
    shadowColor: "#171717",
    shadowOffset: { width: -2, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  pic: {
    width: 100,
    height: "100%",
    objectFit: "contain",
    padding: 10,
    borderRadius: 10,
  },
  textContainer: {
    padding: 20,
  },
});
