import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image, Alert, Platform } from 'react-native';

const cartItems = [
  { id: '1', name: 'Item 1', price: 110, image: require('@/assets/images/image1.png') },
  { id: '2', name: 'Item 2', price: 290, image: require('@/assets/images/image2.png') },
  { id: '3', name: 'Item 3', price: 810, image: require('@/assets/images/image3.png') },
];

export default function CartScreen() {
  const [items, setItems] = useState(cartItems);

  const handleRemoveItem = (id: string) => {
    // Fonction pour supprimer un produit du panier de la base de données
    console.log(`Remove item with id: ${id}`);
    setItems(items.filter(item => item.id !== id));
  };

  const confirmRemoveItem = (id: string) => {
    Alert.alert(
      "Remove Item",
      "Are you sure you want to remove this item from your cart?",
      [
        {
          text: "Cancel",
          style: "cancel"
        },
        {
          text: "Yes",
          onPress: () => handleRemoveItem(id)
        }
      ]
    );
  };

  const renderItem = ({ item }: { item: { id: string; name: string; price: number; image: any } }) => (
    <View style={styles.card}>
      <Image source={item.image} style={styles.itemImage} />
      <View style={styles.itemDetails}>
        <Text style={styles.itemName}>{item.name}</Text>
      </View>
      <Text style={styles.itemPrice}>${item.price}</Text>
      <TouchableOpacity onPress={() => confirmRemoveItem(item.id)} style={styles.removeButton}>
        <Text style={styles.removeButtonText}>✕</Text>
      </TouchableOpacity>
    </View>
  );

  const total = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cart</Text>
      <FlatList
        data={items}
        renderItem={renderItem}
        keyExtractor={item => item.id}
      />
      <View style={styles.totalContainer}>
        <Text style={styles.totalText}>Total: ${total}</Text>
      </View>
      <TouchableOpacity style={styles.checkoutButton} onPress={() => alert('Proceed to Checkout')}>
        <Text style={styles.checkoutButtonText}>Checkout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f8f8f8',
    paddingBottom: Platform.OS === 'ios' ? 100 : 16, 
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 60,
    paddingTop: 50,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 3,
    flexDirection: 'row',
    alignItems: 'center',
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
    fontWeight: 'bold',
  },
  itemPrice: {
    fontSize: 16,
    color: '#888',
    textAlign: 'right',
    flex: 1,
  },
  removeButton: {
    marginLeft: 16,
  },
  removeButtonText: {
    fontSize: 18,
    color: 'red',
  },
  totalContainer: {
    marginTop: 16,
    padding: 16,
    backgroundColor: '#fff',
    borderRadius: 8,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 3,
  },
  totalText: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  checkoutButton: {
    backgroundColor: '#fcba03',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 16,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 3,
  },
  checkoutButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
});
