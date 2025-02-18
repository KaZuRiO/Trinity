import React from 'react';
import { View, Text, StyleSheet, FlatList, Button, Image } from 'react-native';

const cartItems = [
  { id: '1', name: 'Item 1', price: 110, image: require('@/assets/images/image1.png') },
  { id: '2', name: 'Item 2', price: 290, image: require('@/assets/images/image2.png') },
  { id: '3', name: 'Item 3', price: 810, image: require('@/assets/images/image3.png') },
];

export default function CartScreen() {
  const renderItem = ({ item }: { item: { id: string; name: string; price: number; image: any } }) => (
    <View style={styles.card}>
      <Image source={item.image} style={styles.itemImage} />
      <View style={styles.itemDetails}>
        <Text style={styles.itemName}>{item.name}</Text>
      </View>
      <Text style={styles.itemPrice}>${item.price}</Text>
    </View>
  );

  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Cart</Text>
      <FlatList
        data={cartItems}
        renderItem={renderItem}
        keyExtractor={item => item.id}
      />
      <View style={styles.totalContainer}>
        <Text style={styles.totalText}>Total: ${total}</Text>
      </View>
      <Button title="Checkout" onPress={() => alert('Proceed to Checkout')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f8f8f8',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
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
});
