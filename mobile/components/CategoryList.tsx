import { Text, Image, type TextProps, StyleSheet, View } from "react-native";
import { CategoryType } from "@/constants/Types";
import { CategoryCard } from "./CategoryCard";

export type ThemedTextProps = TextProps & {
  categories: CategoryType[];
};

export function CategoryList({ categories }: ThemedTextProps) {
  return (
    <View style={styles.container}>
      {categories.map((category, index) => (
        <CategoryCard
          key={index}
          category={category}
          style={styles.categoryCard}
        />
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
  container: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  categoryCard: {
    width: "48%", // Pour que deux cartes tiennent sur une ligne avec un peu d'espace
    marginBottom: 10,
  },
});
