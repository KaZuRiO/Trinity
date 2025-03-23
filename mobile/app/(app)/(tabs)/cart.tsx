import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  Alert,
  TextInput,
  Platform,
  KeyboardAvoidingView,
} from "react-native";
import { useColorScheme } from "@/hooks/useColorScheme";
import { createOrder, captureOrder } from "@/services/paypalServices";
import { Linking } from "react-native";
import { WebView } from "react-native-webview";
import { base_url } from "@/constants/Index";

const cartItems = [
  {
    id: "1",
    name: "Item 1",
    price: 110,
    quantity: 1,
    image: require("@/assets/images/image1.png"),
  },
  {
    id: "2",
    name: "Item 2",
    price: 290,
    quantity: 1,
    image: require("@/assets/images/image2.png"),
  },
  {
    id: "3",
    name: "Item 3",
    price: 810,
    quantity: 1,
    image: require("@/assets/images/image3.png"),
  },
  {
    id: "4",
    name: "Item 1",
    price: 110,
    quantity: 1,
    image: require("@/assets/images/image1.png"),
  },
  {
    id: "5",
    name: "Item 2",
    price: 290,
    quantity: 1,
    image: require("@/assets/images/image2.png"),
  },
  {
    id: "6",
    name: "Item 3",
    price: 810,
    quantity: 1,
    image: require("@/assets/images/image3.png"),
  },
  {
    id: "7",
    name: "Item 1",
    price: 110,
    quantity: 1,
    image: require("@/assets/images/image1.png"),
  },
  {
    id: "8",
    name: "Item 2",
    price: 290,
    quantity: 1,
    image: require("@/assets/images/image2.png"),
  },
  {
    id: "9",
    name: "Item 3",
    price: 810,
    quantity: 1,
    image: require("@/assets/images/image3.png"),
  },
  {
    id: "10",
    name: "Item 1",
    price: 110,
    quantity: 1,
    image: require("@/assets/images/image1.png"),
  },
  {
    id: "11",
    name: "Item 2",
    price: 290,
    quantity: 1,
    image: require("@/assets/images/image2.png"),
  },
  {
    id: "12",
    name: "Item 3",
    price: 810,
    quantity: 1,
    image: require("@/assets/images/image3.png"),
  },
];

export default function CartScreen() {
  const [items, setItems] = useState(cartItems);
  const [editingQuantityId, setEditingQuantityId] = useState<string | null>(
    null
  );
  const [quantityInput, setQuantityInput] = useState<string>("");
  const colorScheme = useColorScheme();
  const [loading, setLoading] = useState(false);
  const [webViewUri, setWebViewUri] = useState<string | null>(null);

  const handleRemoveItem = (id: string) => {
    console.log(`Remove item with id: ${id}`);
    setItems(items.filter((item) => item.id !== id));
  };

  const confirmRemoveItem = (id: string) => {
    Alert.alert(
      "Remove Item",
      "Are you sure you want to remove this item from your cart?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Yes",
          onPress: () => handleRemoveItem(id),
        },
      ]
    );
  };

  const handleQuantityChange = (id: string, quantity: string) => {
    const quantityNumber = parseInt(quantity, 10);
    if (isNaN(quantityNumber)) {
      setItems(
        items.map((item) => (item.id === id ? { ...item, quantity: 0 } : item))
      );
    } else if (quantityNumber === 0) {
      confirmRemoveItem(id);
    } else {
      setItems(
        items.map((item) =>
          item.id === id ? { ...item, quantity: quantityNumber } : item
        )
      );
    }
  };

  const handleQuantityInputChange = (text: string) => {
    setQuantityInput(text);
  };

  const handleQuantityInputBlur = (id: string) => {
    handleQuantityChange(id, quantityInput);
    setEditingQuantityId(null);
  };

  const handleCheckout = async () => {
    setLoading(true);
    try {
      const totalValue = items
        .reduce((sum, item) => sum + item.price * item.quantity, 0)
        .toFixed(2);

      const orderData = {
        intent: "CAPTURE",
        payment_source: {
          paypal: {
            experience_context: {
              return_url: `https://www.google.com`,
            },
          },
        },
        purchase_units: [
          {
            amount: {
              currency_code: "EUR",
              value: totalValue,
            },
            items: items.map((item) => ({
              name: item.name,
              unit_amount: {
                currency_code: "EUR",
                value: item.price.toFixed(2),
              },
              quantity: item.quantity,
            })),
          },
        ],
      };
      console.log(orderData);
      const createPaymentData = await createOrder(orderData);
      console.log("createPaymentResponse", createPaymentData);

      if (createPaymentData) {
        const approvalUrl = createPaymentData.links?.find(
          (link) => link.rel === "payer-action"
        )?.href;
        console.log("approvalUrl", approvalUrl);
        if (approvalUrl) {
          console.log("Setting WebView URI:", approvalUrl);
          setWebViewUri(approvalUrl);
        } else {
          console.error("Approval URL not found in createPaymentData");
        }
      }
    } catch (error) {
      console.error("Error during checkout:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleNavigationChange = async (navState: any) => {
    console.log("onNavigationStateChange", navState);

    // Vérifie si l'URL indique un succès ou une annulation
    if (!navState.loading && navState.url.includes(`success`)) {
      console.log("Paiement réussi !");
      const urlParam = navState.url.split("?")[1].split("&");
      const queryParam: any = {};
      urlParam.forEach((param: string) => {
        const keyValue = param.split("=");
        queryParam[keyValue[0]] = decodeURIComponent(keyValue[1]);
      });
      await captureOrder(queryParam.token);
      setWebViewUri(null);
    } else if (navState.url.startsWith(`cancel`)) {
      console.log("Paiement annulé.");
      setWebViewUri(null);
    }
  };

  const renderItem = ({
    item,
  }: {
    item: {
      id: string;
      name: string;
      price: number;
      quantity: number;
      image: any;
    };
  }) => (
    <View
      style={[
        styles.card,
        { backgroundColor: colorScheme === "dark" ? "#000" : "#fff" },
      ]}
    >
      <Image source={item.image} style={styles.itemImage} />
      <View style={styles.itemDetails}>
        <Text
          style={[
            styles.itemName,
            { color: colorScheme === "dark" ? "#fff" : "#000" },
          ]}
        >
          {item.name}
        </Text>
        <View style={styles.quantityContainer}>
          {editingQuantityId === item.id ? (
            <TextInput
              style={[
                styles.input,
                { color: colorScheme === "dark" ? "#fff" : "#000" },
              ]}
              value={quantityInput}
              onChangeText={handleQuantityInputChange}
              onBlur={() => handleQuantityInputBlur(item.id)}
              keyboardType="numeric"
              autoFocus
            />
          ) : (
            <TouchableOpacity
              onPress={() => {
                setEditingQuantityId(item.id);
                setQuantityInput(String(item.quantity));
              }}
            >
              <Text
                style={[
                  styles.itemQuantity,
                  { color: colorScheme === "dark" ? "#fff" : "#000" },
                ]}
              >
                Quantity: {item.quantity}
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
      <Text
        style={[
          styles.itemPrice,
          { color: colorScheme === "dark" ? "#fff" : "#000" },
        ]}
      >
        ${item.price}
      </Text>
      <TouchableOpacity
        onPress={() => confirmRemoveItem(item.id)}
        style={styles.removeButton}
      >
        <Text style={styles.removeButtonText}>✕</Text>
      </TouchableOpacity>
    </View>
  );

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return webViewUri == null ? (
    <View
      style={[
        styles.container,
        { backgroundColor: colorScheme === "dark" ? "#000" : "#fff" },
      ]}
    >
      <Text
        style={[
          styles.title,
          { color: colorScheme === "dark" ? "#fff" : "#000" },
        ]}
      >
        Cart
      </Text>
      <FlatList
        data={items}
        style={styles.flatlist}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 200 }}
      />
      <View
        style={[
          styles.footer,
          { backgroundColor: colorScheme === "dark" ? "#000" : "#fff" },
        ]}
      >
        <View
          style={[
            styles.totalContainer,
            { backgroundColor: colorScheme === "dark" ? "#fff" : "#000" },
          ]}
        >
          <Text
            style={[
              styles.totalText,
              { color: colorScheme === "dark" ? "#000" : "#fff" },
            ]}
          >
            Total: ${total}
          </Text>
        </View>
        <TouchableOpacity
          style={[
            styles.checkoutButton,
            { backgroundColor: colorScheme === "dark" ? "#fff" : "#000" },
          ]}
          onPress={() => handleCheckout()}
          disabled={loading}
        >
          <Text
            style={[
              styles.checkoutButtonText,
              { color: colorScheme === "dark" ? "#000" : "#fff" },
            ]}
          >
            Checkout
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  ) : (
    <View style={[styles.container]}>
      <WebView
        source={{ uri: webViewUri }}
        onNavigationStateChange={handleNavigationChange}
        javaScriptEnabled
        domStorageEnabled
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#f8f8f8",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 60,
    paddingTop: 50,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 16,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 3,
    flexDirection: "row",
    alignItems: "center",
  },
  itemImage: {
    width: 50,
    height: 50,
    borderRadius: 8,
    marginRight: 16,
  },
  itemDetails: {
    flex: 1,
  },
  itemName: {
    fontSize: 18,
    fontWeight: "bold",
  },
  quantityContainer: {
    height: 40, // Fixed height to prevent resizing
    justifyContent: "center",
  },
  itemQuantity: {
    fontSize: 14, // Reduced font size
    color: "#888",
  },
  itemPrice: {
    fontSize: 16,
    color: "#888",
    textAlign: "right",
    flex: 1,
  },
  input: {
    fontSize: 12,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 4,
    marginBottom: 15,
  },
  removeButton: {
    marginLeft: 16,
  },
  removeButtonText: {
    fontSize: 18,
    color: "red",
  },
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    backgroundColor: "#FFF",
  },
  totalContainer: {
    padding: 16,
    backgroundColor: "#fff",
    borderRadius: 8,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 3,
    marginBottom: 16,
  },
  totalText: {
    fontSize: 20,
    fontWeight: "bold",
  },
  checkoutButton: {
    backgroundColor: "#fcba03",
    padding: 16,
    borderRadius: 8,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 3,
    marginBottom: Platform.OS === "ios" ? 100 : 16,
  },
  checkoutButtonText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#fff",
  },
  flatlist: {
    padding: 10,
  },
});
