import { useLocalSearchParams } from "expo-router";
import { View, Image, Text, StyleSheet } from "react-native";
import { ThemedText } from "@/components/ThemedText";
import ParallaxScrollView from "@/components/ParallaxScrollView";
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
    name: "Milka Noisettes",
    price: 0.08,
    nutritionalInfo: "Chocolat au lait avec noisettes",
    quantityInStock: 50,
    category: {
      id: 1,
      libelle: "Chocolat",
      products: [],
    },
    brand: {
      id: 2,
      libelle: "Milka",
      products: [],
    },
    barcode: "9876543210987",
    picture:
      "https://pi.nice-cdn.com/upload/image/product/large/default/67664_5bd85713.1024x1024.png",
  },
  {
    id: 3,
    name: "Oreo Original",
    price: 0.03,
    nutritionalInfo: "Biscuits au cacao fourrés à la vanille",
    quantityInStock: 200,
    category: {
      id: 2,
      libelle: "Biscuits",
      products: [],
    },
    brand: {
      id: 3,
      libelle: "Oreo",
      products: [],
    },
    barcode: "5678901234567",
    picture:
      "https://www.valgourmand.com/43141-superlarge_default/oreo-176g.jpg",
  },
  {
    id: 4,
    name: "Kinder Bueno",
    price: 0.02,
    nutritionalInfo: "Barre chocolatée fourrée au lait et noisettes",
    quantityInStock: 80,
    category: {
      id: 1,
      libelle: "Chocolat",
      products: [],
    },
    brand: {
      id: 4,
      libelle: "Kinder",
      products: [],
    },
    barcode: "1239874563210",
    picture:
      "https://prod.isg.bruneau.media/asset/aHR0cHM6Ly9icnVuZWF1LnNpbXBsZXdvcmtzcGFjZS5uZXQvZmlsZS9wdWJBc3NldEJhc2UvS2doNV9jaFg4c3NDVXEtckJBNnNDQTdfejAyaDljVVZiZW1UWWZsdUFvc3MyM1hvaG5RLzAvcy83MDQ0MTAuanBn/?height=477&quality=85&width=477",
  },
  {
    id: 5,
    name: "Coca-Cola",
    price: 0.02,
    nutritionalInfo: "Boisson gazeuse sucrée",
    quantityInStock: 150,
    category: {
      id: 3,
      libelle: "Boissons",
      products: [],
    },
    brand: {
      id: 5,
      libelle: "Coca-Cola",
      products: [],
    },
    barcode: "4567890123456",
    picture: "https://woodiz.fr/57-large_default/canette-coca-cola-33cl.jpg",
  },
];

const categoryMap: Record<number, string> = {
  1: "https://patissland.fr/cdn/shop/articles/guide-ultime-pour-le-temperage-patissland_e3943985-9fd9-4a9a-b5ad-48ddd9f06c1d.png?v=1730633418",
  2: "🥩",
  3: "🥦",
  4: "🍚",
};

export default function DetailsScreen() {
  const { id } = useLocalSearchParams();

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#A1CEDC", dark: "#1D3D47" }}
      headerImage={<Image source={require("@/assets/images/category.jpg")} />}
    >
      <ThemedText type="subtitle"> Categorie {id}</ThemedText>
      <ProductList
        products={products.filter((c) => c.category.id.toString() === id)}
      ></ProductList>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "flex-start",
  },
});
