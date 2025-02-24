import React, { useState } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity, Image, Platform } from 'react-native';
import EditProfileModal from '@/components/EditProfileModal';
import { ThemedText } from '@/components/ThemedText';
import { useColorScheme } from '@/hooks/useColorScheme';

const UserProfile = [
  { id: '1', firstname: 'Fujin', name: 'Windbreaker', age: 23, sex: 'Homme', city: 'Paris' },
];

export default function ProfileScreen() {
  const [items, setItems] = useState(UserProfile);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedItem, setSelectedItem] = useState(UserProfile[0]);
  const colorScheme = useColorScheme();

  const handleEditItem = (item: any) => {
    setSelectedItem(item);
    setModalVisible(true);
  };

  const handleSaveItem = (updatedItem: any) => {
    setItems(items.map(item => (item.id === updatedItem.id ? updatedItem : item)));
    setModalVisible(false);
  };

  const handleLogout = () => {
    console.log('User logged out');
  };

  const renderItem = ({ item }: { item: { id: string; firstname: string; name: string; age: number; sex: string; city: string } }) => (
    <View style={[styles.card, { backgroundColor: colorScheme === 'dark' ? '#333' : '#fff' }]}>
      <ThemedText style={styles.itemName}>Firstname: {item.firstname}</ThemedText>
      <ThemedText style={styles.itemName}>Lastname: {item.name}</ThemedText>
      <ThemedText style={styles.itemName}>Age: {item.age}</ThemedText>
      <ThemedText style={styles.itemName}>Sex: {item.sex}</ThemedText>
      <ThemedText style={styles.itemName}>City: {item.city}</ThemedText>
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: colorScheme === 'dark' ? '#000' : '#fff' }]}>
      <ThemedText style={styles.title}>Profile</ThemedText>
      <Image source={require('@/assets/images/image1.png')} style={styles.profileImage} />
      <FlatList
        data={items}
        renderItem={renderItem}
        keyExtractor={item => item.id}
      />
      <TouchableOpacity style={styles.buttonModifier} onPress={() => handleEditItem(items[0])}>
        <ThemedText style={styles.buttonText}>Modifier</ThemedText>
      </TouchableOpacity>
      <TouchableOpacity style={styles.buttonDisconnected} onPress={handleLogout}>
        <ThemedText style={styles.buttonText}>Déconnecter</ThemedText>
      </TouchableOpacity>

      <EditProfileModal
        visible={modalVisible}
        item={selectedItem}
        onSave={handleSaveItem}
        onCancel={() => setModalVisible(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    paddingBottom: Platform.OS === 'ios' ? 100 : 16,
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 20,
    paddingTop: 50,
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignSelf: 'center',
    marginBottom: 20,
  },
  card: {
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 3,
  },
  itemName: {
    fontSize: 21,
    fontWeight: 'bold',
    margin: 20,
  },
  buttonModifier: {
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
  buttonDisconnected: {
    backgroundColor: '#cc1d1d',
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
  buttonText: {
    fontWeight: 'bold',
    color: '#fff',
  },
});
