import { Text, Image, type TextProps, StyleSheet, View } from "react-native";
import { CategoryType } from "@/constants/Types";
import { useColorScheme } from "@/hooks/useColorScheme";
import { Link } from "expo-router";

export type CategoryCard = TextProps & {
  category: CategoryType;
};

const categoryMap: Record<number, string> = {
  1: "🥨",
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
      <View
        style={[
          styles.card,
          styles.shadowProp,
          { backgroundColor: colorScheme === "dark" ? "#000" : "#fff" },
        ]}
      >
        <View style={styles.emojiContainer}>
          <Text style={styles.emoji}>{categoryMap[1]}</Text>
        </View>
        <View style={styles.textContainer}>
          <Text
            style={[
              styles.heading,
              { color: colorScheme === "dark" ? "#fff" : "#000" },
            ]}
          >
            {category?.libelle.split(",")[0] ? category.libelle.split(",")[0] : 'Unnamed Category'}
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
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "center",
    borderRadius: 8,
    width: "100%",
    overflow: "hidden",
    padding: 10,
  },
  shadowProp: {
    shadowColor: "#171717",
    shadowOffset: { width: -2, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  emojiContainer: {
    justifyContent: "center",
    alignItems: "center",
    padding: 10,
  },
  emoji: {
    fontSize: 35,
  },
  textContainer: {
    justifyContent: "center",
    alignItems: "center",
    padding: 15,
  },
});
