import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Text, Image, TextInput, Platform, KeyboardAvoidingView, FlatList } from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import { useColorScheme } from '@/hooks/useColorScheme';
import { Link } from 'expo-router';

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
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1 }}
    >
      <FlatList
        ListHeaderComponent={
          <View style={[styles.container, { backgroundColor: colorScheme === 'dark' ? '#000' : '#fff' }]}>
              <ThemedText style={styles.title}>Profile</ThemedText>
              <TouchableOpacity onPress={handleEditToggle} style={styles.editIcon}>
                <Image
                  source={colorScheme === 'dark' ? require('@/assets/images/crayonIconBlanc.png') : require('@/assets/images/crayonIcon.png')}
                  style={styles.SetingImage}
                />
              </TouchableOpacity>
            <Image source={require('@/assets/images/image1.png')} style={styles.profileImage} />
          </View>
        }
        data={items}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        ListFooterComponent={
          isEditing ? (
            <View style={styles.containerSaveCancel}>
              <TouchableOpacity
                style={[styles.buttonSave, { backgroundColor: colorScheme === 'dark' ? '#ffffff' : '#000000' }]}
                onPress={handleSaveItem}>
                <Link href="/profile">
                  <Text style={[styles.textStyle, { color: colorScheme === 'dark' ? '#000000' : '#ffffff' }]}>Save</Text>
                </Link>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.buttonCancel, { backgroundColor: colorScheme === 'dark' ? '#000000' : '#ffffff' }, { borderColor: colorScheme === 'dark' ? '#ffffff' : '#000000' }]}
                onPress={handleCancelEdit}>
                <Link href="/profile">
                  <Text style={[styles.textStyle, { color: colorScheme === 'dark' ? '#ffffff' : '#000000' }]}>Cancel</Text>
                </Link>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.containerLogout}>
              <TouchableOpacity
                style={[styles.buttonDisconnected, { backgroundColor: colorScheme === 'dark' ? '#ffffff' : '#000000' }, { borderColor: colorScheme === 'dark' ? '#ffffff' : '#000000' }]}
                onPress={handleSaveItem}>
                <Link href="/login">
                  <Text style={[styles.textStyle, { color: colorScheme === 'dark' ? '#000000' : '#ffffff' }]}>Logout</Text>
                </Link>
              </TouchableOpacity>
            </View>
          )
        }
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    paddingBottom: Platform.OS === 'ios' ? 100 : 16,
  },
  scrollViewContent: {
    flexGrow: 5,
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
    marginBottom: 20,
    paddingTop: 5,
  },
  profileImage: {
    width: 75,
    height: 75,
    borderRadius: 50,
    alignSelf: 'center',
    marginBottom: 15,
  },
  SetingImage: {
    width: 20,
    height: 20,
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
    padding: 5,
    marginBottom: 10,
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
  containerLogout: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 16,
  },
  buttonDisconnected: {
    padding: 10,
    borderRadius: 8,
    marginBottom: 30,
    alignItems: 'center',
    elevation: 2,
    borderWidth: 1,
    margin: 5,
    width: 80,
  },
  textStyle: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  buttonText: {
    fontWeight: 'bold',
  },
  buttonTextDisconnected: {
    fontWeight: 'bold',
    fontSize: 20,
  },
  containerSaveCancel: {
    flexDirection: 'row', 
    justifyContent: 'space-around',
    marginBottom: 10,
    paddingTop: 25,
  },
  buttonSave: {
    borderRadius: 8,
    borderWidth: 1,
    padding: 10,
    margin: 5,
    elevation: 2,
    width: 80,
  },
  buttonCancel: {
    borderRadius: 8,
    borderWidth: 1,
    padding: 10,
    margin: 5,
    elevation: 2,
    width: 80,
  },
});