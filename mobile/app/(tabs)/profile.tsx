import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image, Alert, Platform } from 'react-native';
import EditProfileModal from '@/components/EditProfileModal';


const UserProfile = [
  { id: '1', firstname: 'Fujin', name: 'Windbreaker', age: 23, sex: 'Homme', city: 'Paris' },
];

export default function ProfileScreen() {
  const [items, setItems] = useState(UserProfile);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedItem, setSelectedItem] = useState(UserProfile[0]);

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
    <View style={styles.card}>
      <Text style={styles.itemName}>Firstname: {item.firstname}</Text>
      <Text style={styles.itemName}>Lastname: {item.name}</Text>
      <Text style={styles.itemName}>Age: {item.age}</Text>
      <Text style={styles.itemName}>Sex: {item.sex}</Text>
      <Text style={styles.itemName}>City: {item.city}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile</Text>
      <Image source={require('@/assets/images/image1.png')} style={styles.profileImage} />
      <FlatList
        data={items}
        renderItem={renderItem}
        keyExtractor={item => item.id}
      />
      <TouchableOpacity style={styles.button} onPress={() => handleEditItem(items[0])}>
        <Text style={styles.buttonText}>Modifier</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button} onPress={handleLogout}>
        <Text style={styles.buttonText}>Déconnecter</Text>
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
    backgroundColor: '#f8f8f8',
    paddingBottom: Platform.OS === 'ios' ? 100 : 16,
  },
  title: {
    fontSize: 24,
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
    backgroundColor: '#fff',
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
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  button: {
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
  buttonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
});
