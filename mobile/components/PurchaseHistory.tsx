import React, { useEffect, useState } from "react";
import {
  View,
  Modal,
  StyleSheet,
  FlatList,
  Text,
  TouchableOpacity,
  Image,
} from "react-native";
import { ThemedText } from "@/components/ThemedText";
import { useColorScheme } from "@/hooks/useColorScheme";
import { OrdersHistory, OrdersProducts } from "@/services/orderServices";
import { InvoiceType, OrderType, ProductOrderType } from "@/constants/Types";

interface PurchaseHistoryProps {
  setView: React.Dispatch<React.SetStateAction<"profile" | "history">>;
}

export default function PurchaseHistory({ setView }: PurchaseHistoryProps) {
  const [history, setHistory] = useState<OrderType[]>([]);
  const [products, setProducts] = useState<ProductOrderType[] | null>(null);
  const [selectedInvoice, setSelectedInvoice] = useState<OrderType | null>(
    null
  );
  const colorScheme = useColorScheme();

  const handleInvoicePress = (invoice: OrderType) => {
    setSelectedInvoice(invoice);
  };

  const handleCloseModal = () => {
    setSelectedInvoice(null);
  };

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const data = await OrdersHistory();
        setHistory(data ?? []);
      } catch (error) {
        console.error("Failed to fetch purchase history", error);
      }
    };
    fetchHistory();
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      if (selectedInvoice) {
        try {
          const data = await OrdersProducts(selectedInvoice.id.toString());
          setProducts(data);
        } catch (error) {
          console.error("Failed to fetch products", error);
        }
      }
    };
    fetchProducts();
  }, [selectedInvoice]);

  const renderItem = ({ item }: { item: OrderType }) => {
    const formattedDate = new Date(item.createdAt).toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });

    return (
      <View
        style={[
          styles.card,
          { backgroundColor: colorScheme === "dark" ? "#000" : "#fff" },
        ]}
      >
        <TouchableOpacity
          style={[
            styles.card,
            { backgroundColor: colorScheme === "dark" ? "#141414FF" : "#fff" },
          ]}
          onPress={() => {
            handleInvoicePress(item);
          }}
        >
          <ThemedText style={styles.itemName}>Date: {formattedDate}</ThemedText>
        </TouchableOpacity>
        <Modal
          animationType="slide"
          transparent={true}
          visible={!!selectedInvoice}
          onRequestClose={handleCloseModal}
        >
          <View style={styles.modalContainer}>
            <View
              style={[
                styles.modalContent,
                { backgroundColor: colorScheme === "dark" ? "#000" : "#fff" },
              ]}
            >
              {products &&
                products.map((order, index) => (
                  <ThemedText key={index} style={styles.itemDate}>
                    {order.product.name} - Quantity : {order.quantity} -{" "}
                    {(order.product.price / 100) * order.quantity} €
                  </ThemedText>
                ))}
              {products && (
                <ThemedText>
                  Total price:{" "}
                  {products.reduce(
                    (total, order) =>
                      total + (order.product.price / 100) * order.quantity,
                    0
                  )}{" "}
                  €
                </ThemedText>
              )}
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
      </View>
    );
  };

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: colorScheme === "dark" ? "#000" : "#fff" },
      ]}
    >
      <View style={styles.header}>
        <ThemedText style={styles.title}>History</ThemedText>
        <TouchableOpacity
          onPress={() => setView("profile")}
          style={styles.profileIcon}
        >
          <Image
            source={
              colorScheme === "dark"
                ? require("@/assets/images/FlecheCercleBlanc.png")
                : require("@/assets/images/FlecheCercleNoir.png")
            }
            style={styles.profileImage}
          />
        </TouchableOpacity>
      </View>
      <FlatList
        data={history}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  title: {
    fontSize: 25,
    fontWeight: "bold",
    marginBottom: 20,
  },
  profileIcon: {
    position: "absolute",
    top: 10,
    right: 8,
  },
  profileImage: {
    width: 24,
    height: 24,
  },
  card: {
    borderRadius: 8,
    borderColor: "#ccc",
    padding: 8,
    marginBottom: 8,
    shadowColor: "#757d77",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 3,
  },
  itemName: {
    fontSize: 16,
    margin: 8,
  },
  itemDate: {
    fontSize: 14,
    margin: 8,
  },
  itemPrice: {
    fontSize: 14,
    margin: 8,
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
});
