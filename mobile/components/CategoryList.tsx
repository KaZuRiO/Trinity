import { FlatList, type TextProps, StyleSheet, View } from "react-native";
import { CategoryType } from "@/constants/Types";
import { CategoryCard } from "./CategoryCard";
import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context";

interface CategoryListProps {
  categories: CategoryType[] | null;
}
export function CategoryList({ categories }: CategoryListProps) {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <FlatList
          data={categories}
          renderItem={({ item }) => <CategoryCard category={item} />}
          keyExtractor={(item) => item.id.toString()}
          scrollEnabled={false}
          ItemSeparatorComponent={() => <View style={{ height: 15 }} />}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  row: {
    justifyContent: "space-between",
  },
  container: {
    paddingHorizontal: 10,
    height: "auto",
  },
});
