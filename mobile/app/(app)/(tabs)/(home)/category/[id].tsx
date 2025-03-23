import React, { useEffect, useState } from "react";
import { useLocalSearchParams } from "expo-router";
import {
  View,
  Image,
  Text,
  TextInput,
  StyleSheet,
  Modal,
  TouchableOpacity,
  useColorScheme,
  FlatList,
} from "react-native";
import { ThemedText } from "@/components/ThemedText";
import { ProductType } from "@/constants/Types";
import { category } from "@/services/categoryServices";
import { addProductToCart } from "@/services/invoiceServices";
import { Cart } from "@/services/orderServices";
import { useFocusEffect } from '@react-navigation/native';

export default function DetailsScreen() {
  const { id } = useLocalSearchParams();
  const colorScheme = useColorScheme();
  const [selectedProduct, setSelectedProduct] = useState<ProductType | null>(
    null
  );
  const [categoryProducts, setSelectedCategory] = useState<
    ProductType[] | null
  >(null);
  const [quantity, setQuantity] = useState(1); // Product quantity in the modal

  useFocusEffect(
    React.useCallback(() => {
      fetchCategoriesData();
    }, []) 
  );
  
  async function fetchCategoriesData() {
    try {
      const responseCategory = await category(Number(id));
      setSelectedCategory(responseCategory)
    }
    catch (err) {
      console.log("Erreur :", err)
    }
  }
  const handleAddToCart = async (productId: number, quantity: number) => {
    try {
      const orderId = await Cart();
      if (orderId != null) {
        await addProductToCart(orderId?.id, productId, quantity);
      }
    } catch (err) {
      console.log("Erreur :", err);
    }

    handleCloseModal();
  };

  const handleProductPress = (product: ProductType) => {
    setSelectedProduct(product);
  };

  const handleCloseModal = () => {
    setSelectedProduct(null);
  };

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: colorScheme === "dark" ? "#000" : "#fff" },
      ]}
    >
      <Image
        source={require("@/assets/images/category.jpg")}
        style={styles.headerImage}
      />
      {categoryProducts && categoryProducts.length > 0 ? (
        <ThemedText type="subtitle" style={styles.title}>
          Name:{" "}
          <ThemedText type="subtitle">
            {categoryProducts[0].category.libelle}
          </ThemedText>
        </ThemedText>
      ) : (
        <ThemedText type="subtitle" style={styles.title}>
          Unnamed Category
        </ThemedText>
      )}
      <FlatList
        data={categoryProducts}
        style={styles.flatlist}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[
              styles.card,
              {
                backgroundColor: colorScheme === "dark" ? "#141414FF" : "#fff",
              },
            ]}
            onPress={() => {
              handleProductPress(item);
            }}
          >
            <Image source={{ uri: item.picture }} style={styles.image} />
            <View style={styles.details}>
              <ThemedText style={styles.name}>{item.name}</ThemedText>
              <ThemedText style={styles.price}>${item.price}</ThemedText>
            </View>
          </TouchableOpacity>
        )}
        keyExtractor={(item) => item.id.toString()}
      />
      {selectedProduct && (
        <Modal
          animationType="slide"
          transparent={true}
          visible={!!selectedProduct}
          onRequestClose={handleCloseModal}
        >
          <View style={styles.modalContainer}>
            <View
              style={[
                styles.modalContent,
                { backgroundColor: colorScheme === "dark" ? "#000" : "#fff" },
              ]}
            >
              <Image
                source={{ uri: selectedProduct.picture }}
                style={styles.imageInPopUp}
              />
              <ThemedText
                style={[
                  styles.modalTitleText,
                  { color: colorScheme === "dark" ? "#fff" : "#000" },
                ]}
              >
                {selectedProduct.name}
              </ThemedText>
              {/* Quantity controls View (increase/decrease) */}
              <View style={styles.quantityContainer}>
                <TouchableOpacity
                  onPress={() =>
                    setQuantity((prevquantity) => Math.max(1, prevquantity - 1))
                  }
                  style={[
                    styles.decreaseButton,
                    {
                      backgroundColor:
                        colorScheme === "dark" ? "#000000" : "#ffffff",
                      borderColor:
                        colorScheme === "dark" ? "#ffffff" : "#000000",
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.textStyle,
                      { color: colorScheme === "dark" ? "#ffffff" : "#000000" },
                    ]}
                  >
                    -
                  </Text>
                </TouchableOpacity>
                <TextInput
                  editable
                  keyboardType="number-pad"
                  value={String(quantity)}
                  onChange={(e) =>
                    setQuantity(parseInt(e.nativeEvent.text, 10) || 1)
                  }
                  placeholderTextColor={
                    colorScheme === "dark" ? "#ffffff" : "#000000"
                  }
                  style={[
                    styles.inputquantity,
                    { color: colorScheme === "dark" ? "#ffffff" : "#000000" },
                  ]}
                />
                <TouchableOpacity
                  onPress={() => setQuantity(quantity + 1)}
                  style={[
                    styles.increaseButton,
                    {
                      backgroundColor:
                        colorScheme === "dark" ? "#000000" : "#ffffff",
                      borderColor:
                        colorScheme === "dark" ? "#ffffff" : "#000000",
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.textStyle,
                      { color: colorScheme === "dark" ? "#ffffff" : "#000000" },
                    ]}
                  >
                    +
                  </Text>
                </TouchableOpacity>
              </View>
              <ThemedText
                style={[
                  styles.modalText,
                  { color: colorScheme === "dark" ? "#fff" : "#000" },
                ]}
              >
                Nutritional Info: {selectedProduct.nutritionalInfo}
              </ThemedText>
              <ThemedText
                style={[
                  styles.modalText,
                  { color: colorScheme === "dark" ? "#fff" : "#000" },
                ]}
              >
                Price: ${selectedProduct.price}
              </ThemedText>
              <ThemedText
                style={[
                  styles.modalText,
                  { color: colorScheme === "dark" ? "#fff" : "#000" },
                ]}
              >
                Category:{" "}
                {selectedProduct?.category?.libelle
                  ? selectedProduct?.category?.libelle
                  : "Unnamed Category"}
              </ThemedText>
              <ThemedText
                style={[
                  styles.modalText,
                  { color: colorScheme === "dark" ? "#fff" : "#000" },
                ]}
              >
                Brand:{" "}
                {selectedProduct?.brand?.libelle
                  ? selectedProduct?.brand?.libelle
                  : "No Brand"}
              </ThemedText>
              <TouchableOpacity
                style={[
                  styles.closeButton,
                  { backgroundColor: colorScheme === "dark" ? "#fff" : "#000" },
                ]}
                onPress={() => {
                  handleAddToCart(selectedProduct?.id, quantity);
                }}
              >
                <Text
                  style={[
                    styles.addCartText,
                    { color: colorScheme === "dark" ? "#000" : "#fff" },
                  ]}
                >
                  Add to cart
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.closeButton,
                  {
                    backgroundColor:
                      colorScheme === "dark" ? "#000000" : "#ffffff",
                    borderColor: colorScheme === "dark" ? "#ffffff" : "#000000",
                  },
                ]}
                onPress={handleCloseModal}
              >
                <Text
                  style={[
                    styles.closeButtonText,
                    { color: colorScheme === "dark" ? "#fff" : "#000" },
                  ]}
                >
                  Close
                </Text>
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
    width: "100%",
    height: 250,
  },
  card: {
    flexDirection: "row",
    padding: 10,
    marginVertical: 5,
    backgroundColor: "#fff",
    borderRadius: 8,
    shadowColor: "#000",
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
    justifyContent: "center",
  },
  name: {
    fontSize: 16,
    fontWeight: "bold",
  },
  price: {
    fontSize: 14,
    color: "#888",
  },
  itemText: {
    fontSize: 12,
  },

  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    width: "80%",
    backgroundColor: "white",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#757d77",
    padding: 16,
    shadowColor: "#000",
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
    fontWeight: "bold",
  },
  closeButton: {
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
    width: "auto",
    marginTop: 16,
    borderWidth: 1,
  },
  closeButtonText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#fff",
  },
  addCartText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#fff",
  },
  quantityContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  quantityText: {
    fontWeight: "bold",
    textAlign: "center",
    padding: 10,
    width: 50,
  },
  decreaseButton: {
    borderRadius: 8,
    borderWidth: 1,
    justifyContent: "center",
    margin: 5,
    elevation: 2,
    width: 35,
    height: 35,
  },
  increaseButton: {
    borderRadius: 8,
    borderWidth: 1,
    justifyContent: "center",
    margin: 5,
    elevation: 2,
    width: 35,
    height: 35,
  },
  inputquantity: {
    fontWeight: "bold",
    textAlign: "center",
    padding: 10,
    width: "auto",
  },
  textStyle: {
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },
  title: {
    padding: 20,
  },
  flatlist: {
    padding: 15,
  },
});