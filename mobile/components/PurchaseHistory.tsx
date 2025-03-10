import React, { useEffect, useState } from 'react';
import { View, StyleSheet, FlatList, Text } from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import { useColorScheme } from '@/hooks/useColorScheme';

const mockPurchaseHistory = [
  { id: '1', item: 'Item 1', date: '2023-01-01', price: 110 },
  { id: '2', item: 'Item 2', date: '2023-02-01', price: 290 },
  { id: '3', item: 'Item 3', date: '2023-03-01', price: 810 },
];

export default function PurchaseHistory() {
  const [history, setHistory] = useState(mockPurchaseHistory);
  const colorScheme = useColorScheme();

  useEffect(() => {
    // Fetch purchase history from backend
    // Example:
    // fetch('/api/purchase-history')
    //   .then(response => response.json())
    //   .then(data => setHistory(data));
  }, []);

  const renderItem = ({ item }: { item: { id: string; item: string; date: string; price: number } }) => (
    <View style={[styles.card, { backgroundColor: colorScheme === 'dark' ? '#000' : '#fff' }]}>
      <ThemedText style={styles.itemName}>Item: {item.item}</ThemedText>
      <ThemedText style={styles.itemDate}>Date: {item.date}</ThemedText>
      <ThemedText style={styles.itemPrice}>Price: ${item.price}</ThemedText>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={history}
        renderItem={renderItem}
        keyExtractor={item => item.id}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  card: {
    borderRadius: 8,
    borderColor: '#ccc',
    borderWidth: 1,
    padding: 8,
    marginBottom: 8,
    shadowColor: '#757d77',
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
});
