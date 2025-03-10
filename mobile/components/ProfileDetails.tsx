import React, { useState } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity, TextInput } from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import { useColorScheme } from '@/hooks/useColorScheme';

const UserProfile = [
  { id: '1', firstname: 'Fujin', name: 'Windbreaker', age: 23, sex: 'Homme', city: 'Paris' },
];

export default function ProfileDetails() {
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
    <View style={styles.container}>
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
          <TouchableOpacity style={[styles.buttonCancel, { backgroundColor: colorScheme === 'dark' ? '#fff' : '#000' }]} onPress={handleCancelEdit}>
            <ThemedText style={[styles.buttonText, { color: colorScheme === 'dark' ? '#000' : '#fff' }]}>Cancel</ThemedText>
          </TouchableOpacity>
        </View>
      )}
      {!isEditing && (
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={[styles.buttonEdit, { backgroundColor: colorScheme === 'dark' ? '#fff' : '#000' }]} onPress={handleEditToggle}>
            <ThemedText style={[styles.buttonText, { color: colorScheme === 'dark' ? '#000' : '#fff' }]}>Edit</ThemedText>
          </TouchableOpacity>
        </View>
      )}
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
  input: {
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    marginBottom: 20,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 16,
  },
  buttonEdit: {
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
  buttonText: {
    fontWeight: 'bold',
    color: '#fff',
  },
});
