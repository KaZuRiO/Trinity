import { Text, Image, type TextProps, StyleSheet, View } from "react-native";
import { CategoryType } from "@/constants/Types";
import { useColorScheme } from "@/hooks/useColorScheme";
import { Link } from "expo-router";

export type CategoryCard = TextProps & {
  category: CategoryType;
};

export function CategoryCard({ category }: CategoryCard) {
  const colorScheme = useColorScheme();
  return (
    <Link
      href={{
        pathname: "/category/[id]",
        params: { id: category.id },
      }}
      style={styles.link}
    >
      <View
        style={[
          styles.card,
          { backgroundColor: colorScheme === "dark" ? "#000" : "#fff" },
        ]}
      >
        <View style={styles.emojiContainer}>
          <Text style={styles.emoji}>📌</Text>
        </View>
        <View style={styles.textContainer}>
          <Text
            style={[
              styles.heading,
              { color: colorScheme === "dark" ? "#fff" : "#000" },
            ]}
          >
            {category?.libelle.split(",")[0]
              ? category.libelle.split(",")[0]
              : "Unnamed Category"}
          </Text>
        </View>
      </View>
    </Link>
  );
}

const styles = StyleSheet.create({
  link: {
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.23,
    shadowRadius: 2.62,

    elevation: 4,
  },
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
    padding: 10,
    overflow: "hidden",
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
