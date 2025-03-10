import React, { useState } from 'react';
import { useLocalSearchParams } from 'expo-router';
import { View, Image, Text, StyleSheet, Modal, TouchableOpacity, useColorScheme, FlatList } from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import { ProductList } from '@/components/ProductList';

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
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  interface Category {
    id: number;
    libelle: string;
    products: Product[];
  }

  interface Brand {
    id: number;
    libelle: string;
    products: Product[];
  }

  interface Product {
    id: number;
    name: string;
    price: number;
    nutritionalInfo: string;
    quantityInStock: number;
    category: Category;
    brand: Brand;
    barcode: string;
    picture: string;
  }

  const colorScheme = useColorScheme();

  const handleProductPress = (product: Product) => {
    setSelectedProduct(product);
  };

  const handleCloseModal = () => {
    setSelectedProduct(null);
  };

  return (
    <View style={[styles.container, { backgroundColor: colorScheme === 'dark' ? '#000' : '#fff' }]}>
      <Image source={require("@/assets/images/category.jpg")} style={styles.headerImage} />
      <ThemedText type="subtitle">Categorie {id}</ThemedText>
      <FlatList
        data={products.filter((c) => c.category.id.toString() === id)}
        renderItem={({ item }) => (
          <TouchableOpacity style={[styles.card, { backgroundColor: colorScheme === 'dark' ? '#141414FF' : '#fff' }]} onPress={() => handleProductPress(item)}>
            <Image source={{ uri: item.picture }} style={styles.image} />
            <View style={styles.details}>
              <ThemedText style={styles.name}>{item.name}</ThemedText>
              <ThemedText style={styles.price}>${item.price}</ThemedText>
            </View>
          </TouchableOpacity>
        )}
        keyExtractor={item => item.id.toString()}
      />
      {selectedProduct && (
        <Modal
          animationType="slide"
          transparent={true}
          visible={!!selectedProduct}
          onRequestClose={handleCloseModal}
        >
          <View style={styles.modalContainer}>
            <View style={[styles.modalContent, { backgroundColor: colorScheme === 'dark' ? '#000' : '#fff' }]}>
              <Image source={{ uri: selectedProduct.picture }} style={styles.imageInPopUp} />
              <ThemedText style={[styles.modalTitleText, { color: colorScheme === 'dark' ? '#fff' : '#000' }]}>{selectedProduct.name}</ThemedText>
              <ThemedText style={[styles.modalText, { color: colorScheme === 'dark' ? '#fff' : '#000' }]}>Nutritional Info: {selectedProduct.nutritionalInfo}</ThemedText>
              <ThemedText style={[styles.modalText, { color: colorScheme === 'dark' ? '#fff' : '#000' }]}>Price: ${selectedProduct.price}</ThemedText>
              <ThemedText style={[styles.modalText, { color: colorScheme === 'dark' ? '#fff' : '#000' }]}>Category: {selectedProduct.category.libelle}</ThemedText>
              <ThemedText style={[styles.modalText, { color: colorScheme === 'dark' ? '#fff' : '#000' }]}>Brand: {selectedProduct.brand.libelle}</ThemedText>
              <TouchableOpacity style={[styles.closeButton, { backgroundColor: colorScheme === 'dark' ? '#fff' : '#000' }]} onPress={handleCloseModal}>
                <Text style={[styles.closeButtonText, { color: colorScheme === 'dark' ? '#000' : '#fff' }]}>Close</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerImage: {
    width: '100%',
    height: 250,
  },
  card: {
    flexDirection: 'row',
    padding: 10,
    marginVertical: 5,
    backgroundColor: '#fff',
    borderRadius: 8,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 3,
  },
  imageInPopUp: {
    width: 75,
    height: 75,
    borderRadius: 8,
    marginBottom: 20,
  },
  image: {
    width: 50,
    height: 50,
    borderRadius: 8,
    marginRight: 10,
  },
  details: {
    flex: 1,
    justifyContent: 'center',
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  price: {
    fontSize: 14,
    color: '#888',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '80%',
    backgroundColor: 'white',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#757d77',
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 5,
  },
  modalText: {
    fontSize: 16,
    marginBottom: 8,
  },
  modalTitleText: {
    fontSize: 20,
    marginBottom: 8,
    fontWeight: 'bold',
  },
  closeButton: {
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 16,
  },
  closeButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
});
