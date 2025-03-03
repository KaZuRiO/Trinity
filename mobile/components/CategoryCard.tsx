import { Text, Image, type TextProps, StyleSheet, View } from "react-native";
import { CategoryType, ProductType } from "@/constants/Types";
import { useColorScheme } from "@/hooks/useColorScheme";
import { Link } from "expo-router";

export type CategoryCard = TextProps & {
  category: CategoryType;
};

const categoryMap: Record<number, string> = {
  1: "🍫",
  2: "🥩",
  3: "🥦",
  4: "🍚",
};

export function CategoryCard({ category }: CategoryCard) {
  const colorScheme = useColorScheme();
  return (
    <Link
      href={{
        pathname: "/category/[id]",
        params: { id: category.id },
      }}
    >
      {category.id}
      <View
        style={[
          styles.card,
          styles.shadowProp,
          { backgroundColor: colorScheme === "dark" ? "#000" : "#fff" },
        ]}
      >
        <Text style={styles.emoji}>{categoryMap[category.id]}</Text>
        <View style={styles.textContainer}>
          <Text
            style={[
              styles.heading,
              { color: colorScheme === "dark" ? "#fff" : "#000" },
            ]}
          >
            {category.libelle}
          </Text>
        </View>
      </View>
    </Link>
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
    padding: 25,
  },
  emoji: {
    fontSize: 35,
    padding: 20,
  },
});
