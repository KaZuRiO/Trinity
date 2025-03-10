import React from 'react';
import { View, FlatList, TouchableOpacity, Image, StyleSheet, TextProps } from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import { ProductType } from "@/constants/Types";

export type ThemedTextProps = TextProps & {
  products: ProductType[];
  onProductPress: (product: ProductType) => void;
};

export function ProductList({ products, onProductPress }: ThemedTextProps) {
  const renderItem = ({ item }: { item: ProductType }) => (
    <TouchableOpacity style={styles.card} onPress={() => onProductPress(item)}>
      <Image source={{ uri: item.picture }} style={styles.image} />
      <View style={styles.details}>
        <ThemedText style={styles.name}>{item.name}</ThemedText>
        <ThemedText style={styles.price}>${item.price}</ThemedText>
      </View>
    </TouchableOpacity>
  );

  return (
    <FlatList
      data={products}
      renderItem={renderItem}
      keyExtractor={item => item.id.toString()}
    />
  );
}

const styles = StyleSheet.create({
  heading: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 13,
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
  shadowProp: {
    shadowColor: "#171717",
    shadowOffset: { width: -2, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  pic: {
    width: 100,
    height: "100%",
    objectFit: "contain",
    padding: 10,
  },
  textContainer: {
    padding: 20,
  },
});
