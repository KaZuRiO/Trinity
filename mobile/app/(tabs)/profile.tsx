import React, { useState } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity, Image, TextInput, Platform } from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import { useColorScheme } from '@/hooks/useColorScheme';

const UserProfile = [
  { id: '1', firstname: 'Fujin', name: 'Windbreaker', age: 23, sex: 'Homme', city: 'Paris' },
];

export default function ProfileScreen() {
  const [items, setItems] = useState(UserProfile);
  const [isEditing, setIsEditing] = useState(false);
  const [editedItem, setEditedItem] = useState(UserProfile[0]);
  const colorScheme = useColorScheme();

  const handleEditToggle = () => {
    setIsEditing(!isEditing);
  };

  const handleSaveItem = () => {
    setItems(items.map(item => (item.id === editedItem.id ? editedItem : item)));
    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    setEditedItem(items[0]);
    setIsEditing(false);
  };

  const renderItem = ({ item }: { item: { id: string; firstname: string; name: string; age: number; sex: string; city: string } }) => (
    isEditing ? (
      <>
        <TextInput
          style={[styles.input, { color: colorScheme === 'dark' ? '#fff' : '#000' }]}
          value={editedItem.firstname}
          onChangeText={text => setEditedItem({ ...editedItem, firstname: text })}
          placeholderTextColor={colorScheme === 'dark' ? '#888' : '#ccc'}
        />
        <TextInput
          style={[styles.input, { color: colorScheme === 'dark' ? '#fff' : '#000' }]}
          value={editedItem.name}
          onChangeText={text => setEditedItem({ ...editedItem, name: text })}
        />
        <TextInput
          style={[styles.input, { color: colorScheme === 'dark' ? '#fff' : '#000' }]}
          value={String(editedItem.age)}
          onChangeText={text => setEditedItem({ ...editedItem, age: Number(text) })}
          keyboardType="numeric"
        />
        <TextInput
          style={[styles.input, { color: colorScheme === 'dark' ? '#fff' : '#000' }]}
          value={editedItem.sex}
          onChangeText={text => setEditedItem({ ...editedItem, sex: text })}
        />
        <TextInput
          style={[styles.input, { color: colorScheme === 'dark' ? '#fff' : '#000' }]}
          value={editedItem.city}
          onChangeText={text => setEditedItem({ ...editedItem, city: text })}
        />
      </>
    ) : (
      <View style={[styles.card, { backgroundColor: colorScheme === 'dark' ? '#000' : '#fff' }]}>
        <ThemedText style={styles.itemName}>Firstname: {item.firstname}</ThemedText>
        <ThemedText style={styles.itemName}>Lastname: {item.name}</ThemedText>
        <ThemedText style={styles.itemName}>Age: {item.age}</ThemedText>
        <ThemedText style={styles.itemName}>Sex: {item.sex}</ThemedText>
        <ThemedText style={styles.itemName}>City: {item.city}</ThemedText>
      </View>
    )
  );

  return (
    <View style={[styles.container, { backgroundColor: colorScheme === 'dark' ? '#000' : '#fff' }]}>
      <ThemedText style={styles.title}>Profile</ThemedText>
      <TouchableOpacity onPress={handleEditToggle} style={styles.editIcon}>
      <Image
        source={colorScheme === 'dark' ? require('@/assets/images/crayonIconBlanc.png') : require('@/assets/images/crayonIcon.png')}
        style={styles.SetingImage}
      />
      </TouchableOpacity>
      <Image source={require('@/assets/images/image1.png')} style={styles.profileImage} />

      <FlatList
        data={items}
        renderItem={renderItem}
        keyExtractor={item => item.id}
      />
      {isEditing && (
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={[styles.buttonSave, { backgroundColor: colorScheme === 'dark' ? '#fff' : '#000' }]} onPress={handleSaveItem}>
            <ThemedText style={[styles.buttonText, { color: colorScheme === 'dark' ? '#000' : '#fff' }]}>Save</ThemedText>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.buttonCancel, { backgroundColor: colorScheme === 'dark' ? '#000' : '#fff' }]} onPress={handleCancelEdit}>
            <ThemedText style={[styles.buttonText, { color: colorScheme === 'dark' ? '#fff' : '#000' }]}>Cancel</ThemedText>
          </TouchableOpacity>
        </View>
      )}
      { !isEditing && (
      <View style={styles.buttonContainer}>
          <TouchableOpacity style={[styles.buttonDisconnected, { backgroundColor: colorScheme === 'dark' ? '#fff' : '#000' }]} onPress={handleSaveItem}>
            <ThemedText style={[styles.buttonTextDisconnected, { color: colorScheme === 'dark' ? '#000' : '#fff' }]}>Logout</ThemedText>
          </TouchableOpacity>
        </View>)}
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
    marginBottom: 30,
  },
  SetingImage: {
    width: 25,
    height: 25,
    alignSelf: 'center',
    marginBottom: 15,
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
    fontSize: 20,
    margin: 10,
  },
  input: {
    fontSize: 18,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    marginBottom: 20,
  },
  editIcon: {
    position: 'absolute',
    top: 50,
    right: 16,
  },
  editImage: {
    width: 24,
    height: 24,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 16,
  },
  buttonSave: {
    backgroundColor: '#4CAF50',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    shadowColor: '#757d77',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 3,
  },
  buttonCancel: {
    backgroundColor: '#cc1d1d',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    shadowColor: '#757d77',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 3,
  },
  buttonDisconnected: {
    backgroundColor: '#cc1d1d',
    padding: 20,
    borderRadius: 8,
    marginBottom: 30,
    alignItems: 'center',
    shadowColor: '#757d77',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 3,
  },
  buttonText: {
    fontWeight: 'bold',
    color: '#fff',
  },
  buttonTextDisconnected: {
    fontWeight: 'bold',
    color: '#fff',
    fontSize: 20,
  },
});
