import React, { useEffect, useState } from "react";
import { useLocalSearchParams } from 'expo-router';
import { View, Image, Text, StyleSheet, Modal, TouchableOpacity, useColorScheme, FlatList } from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import { CategoryType, ProductType } from '@/constants/Types';
import { category } from '@/services/categoryServices';

export default function DetailsScreen() {
  const { id } = useLocalSearchParams();
  const colorScheme = useColorScheme();
  const [selectedProduct, setSelectedProduct] = useState<ProductType | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<CategoryType | null>();
  const [products, setProducts] = useState<ProductType[] | null>();

  useEffect(() => {
    async function fetchData() {
      try {
        const responseCategory = await category(Number(id));
        setSelectedCategory(responseCategory)
        setProducts(responseCategory?.products)
        // console.log(responseCategory)
        // console.log(products)
      }
      catch (err) {
        console.log("Erreur :", err)

      }
    }
    fetchData()
  }, [])

  const handleProductPress = (product: ProductType) => {
    setSelectedProduct(product);
  };

  const handleCloseModal = () => {
    setSelectedProduct(null);
  };

  return (
    <View style={[styles.container, { backgroundColor: colorScheme === 'dark' ? '#000' : '#fff' }]}>
      <Image source={require("@/assets/images/category.jpg")} style={styles.headerImage} />
      <ThemedText type="subtitle">Name: <ThemedText type="defaultSemiBold">{selectedCategory?.libelle ? selectedCategory.libelle : 'Unnamed Category'}</ThemedText></ThemedText>
      <FlatList
        data={products}
        renderItem={({ item }) => (
          <TouchableOpacity style={[styles.card, { backgroundColor: colorScheme === 'dark' ? '#141414FF' : '#fff' }]} onPress={() => handleProductPress(item)}>
            <Image source={{ uri: item.picture }} style={styles.image} />
            <View style={styles.details}>
              <ThemedText style={styles.name}>{item.name}</ThemedText>
              <ThemedText style={styles.price}>${item.price}</ThemedText>
              <ThemedText style={styles.itemText}>{item.brand.libelle}</ThemedText>
              <ThemedText style={styles.itemText}>{item.category.libelle}</ThemedText>
              <ThemedText style={styles.itemText}>{item.nutritionalInfo}</ThemedText>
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
  itemText: {
    fontSize: 12,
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
