import { Image, StyleSheet, View } from "react-native";
import { Link, useNavigation } from "expo-router";

import { HelloWave } from "@/components/HelloWave";
import ParallaxScrollView from "@/components/ParallaxScrollView";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { CategoryList } from "@/components/CategoryList";

const categories = [
  {
    id: 1,
    libelle: "Chocolat",
    products: [],
  },
  {
    id: 2,
    libelle: "Viande",
    products: [],
  },
  {
    id: 3,
    libelle: "Epicerie",
    products: [],
  },
  {
    id: 4,
    libelle: "Légumes",
    products: [],
  },
];

export default function HomeScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#A1CEDC", dark: "#1D3D47" }}
      headerImage={
        <Image
          source={require("@/assets/images/vegetables.jpg")}
          style={styles.reactLogo}
        />
      }
    >
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Welcome !</ThemedText>
        <HelloWave />
      </ThemedView>
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">All categories :</ThemedText>
        <CategoryList categories={categories} />
      </ThemedView>
      <Link href="/login">
        <View>
          <ThemedText type="defaultSemiBold">login</ThemedText>
        </View>
      </Link>
      <Link href="/register">
        <View>
          <ThemedText type="defaultSemiBold">Register</ThemedText>
        </View>
      </Link>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: "100%",
    width: "100%",
    bottom: 0,
    left: 0,
    position: "absolute",
  },
  button: {
    backgroundColor: "#59b7e3",
    justifyContent: "center",
    height: 40,
    width: 90,
    marginTop: 10,
    marginBottom: 10,
    borderRadius: 10,
    alignItems: "center",
    verticalAlign: "middle",
  },
});
