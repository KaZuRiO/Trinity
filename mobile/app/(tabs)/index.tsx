import { Image, StyleSheet, View } from "react-native";
import { Link, useNavigation } from 'expo-router';

import { HelloWave } from "@/components/HelloWave";
import ParallaxScrollView from "@/components/ParallaxScrollView";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { ProductList } from "@/components/ProductList";

const products = [
  {
    id: 1,
    name: "Nutella",
    price: 0.09,
    nutritionalInfo: "Huile de palme pas mal",
    quantityInStock: 100,
    category: {
      id: 1,
      libelle: "Chocolat",
      products: [],
    },
    brand: {
      id: 1,
      libelle: "Nutella",
      products: [],
    },
    barcode: "1234567890123",
    picture:
      "https://ciss-imagearticle.s3.fr-par.scw.cloud/747049/149964/big_1_20250717.jpg",
  },
  {
    id: 2,
    name: "Pom Pote",
    price: 0.02,
    nutritionalInfo: "Huile de palme pas mal",
    quantityInStock: 100,
    category: {
      id: 1,
      libelle: "Chocolat",
      products: [],
    },
    brand: {
      id: 1,
      libelle: "Nutella",
      products: [],
    },
    barcode: "1234567890123",
    picture:
      "https://www.alphaprix.com/27825-superlarge_default/pom-potes-pomme-gourdes-90g-sans-sucre-ajoute.jpg",
  },
  {
    id: 3,
    name: "Kinder Coutry",
    price: 0.03,
    nutritionalInfo: "Huile de palme pas mal",
    quantityInStock: 100,
    category: {
      id: 1,
      libelle: "Chocolat",
      products: [],
    },
    brand: {
      id: 1,
      libelle: "Nutella",
      products: [],
    },
    barcode: "1234567890123",
    picture: "https://media.maxiburo.fr/j2svp/zoom/79/67/68/796768.jpg",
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
        <ThemedText type="subtitle">Your products :</ThemedText>
        <ProductList products={products} />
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
