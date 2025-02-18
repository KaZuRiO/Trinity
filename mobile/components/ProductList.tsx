import { Text, Image, type TextProps, StyleSheet, View } from "react-native";
import { ProductType } from "@/constants/Types";
import { ProductCard } from "./ProductCard";

export type ThemedTextProps = TextProps & {
  products: ProductType[];
};

export function ProductList({ products }: ThemedTextProps) {
  return (
    <View>
      {products.map((product, index) => (
        <ProductCard key={index} product={product} />
      ))}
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
  },
  textContainer: {
    padding: 20,
  },
});
