import React, { useState, useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity, Text, Image, TextInput, Platform, KeyboardAvoidingView, FlatList, Alert } from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import { useColorScheme } from '@/hooks/useColorScheme';
import { Link } from 'expo-router';
import { UserType } from '@/constants/Types';
// import { myInformation, updateMyInformation, deleteMyAccount } from '@/services/userServices';

// Utilisateur en dur pour les tests
const hardcodedUser: UserType = {
  id: 1,
  adress: '123 Main St',
  city: 'Paris',
  country: 'France',
  zipcode: 75001,
  firstName: 'John',
  lastName: 'Doe',
  isActive: true,
  email: 'john.doe@example.com',
  password: 'password123',
  phoneNumber: 1234567890,
  role: { id: 1, libelle: 'User' },
  orders: { id: 1, product_list_id: 1, user_id: 1, valid: true }
};

export default function ProfileScreen() {
  const [items, setItems] = useState<UserType[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editedItem, setEditedItem] = useState<UserType | null>(null);
  const colorScheme = useColorScheme();

  useEffect(() => {
    // Utiliser les données en dur pour les tests
    setItems([hardcodedUser]);
    setEditedItem(hardcodedUser);

    // Remplacer par un appel API :
    // const fetchUserProfile = async () => {
    //   try {
    //     const userInfo = await myInformation();
    //     if (userInfo) {
    //       setItems([userInfo]);
    //       setEditedItem(userInfo);
    //     }
    //   } catch (error) {
    //     console.error('Failed to fetch user information:', error);
    //   }
    // };
    // fetchUserProfile();
  }, []);

  const handleEditToggle = () => {
    setIsEditing(!isEditing);
  };

  const handleSaveItem = async () => {
    try {
      if (editedItem) {
        // Simuler la mise à jour des informations utilisateur
        setItems(items.map(item => (item.id === editedItem.id ? editedItem : item)));

        // Remplacer par un appel API :
        // await updateMyInformation(editedItem);
      }
      setIsEditing(false);
    } catch (error) {
      console.error('Failed to update user information:', error);
    }
  };

  const handleCancelEdit = () => {
    setEditedItem(items[0]);
    setIsEditing(false);
  };

  const handleLogout = async () => {
    try {
      // Simuler la déconnexion de l'utilisateur
      console.log('User logged out');

      // Remplacer par un appel API :
      // await deleteMyAccount();
      // Rediriger vers la page de connexion ou effectuer d'autres actions de déconnexion
    } catch (error) {
      console.error('Failed to delete account:', error);
    }
  };

  const renderItem = ({ item }: { item: UserType }) => (
    isEditing ? (
      <>
        <TextInput
          style={[styles.input, { color: colorScheme === 'dark' ? '#fff' : '#000' }]}
          value={editedItem ? editedItem.firstName : ''}
          onChangeText={text => setEditedItem(editedItem ? { ...editedItem, firstName: text } : null)}
          placeholderTextColor={colorScheme === 'dark' ? '#888' : '#ccc'}
        />
        <TextInput
          style={[styles.input, { color: colorScheme === 'dark' ? '#fff' : '#000' }]}
          value={editedItem ? editedItem.lastName : ''}
          onChangeText={text => setEditedItem(editedItem ? { ...editedItem, lastName: text } : null)}
        />
        <TextInput
          style={[styles.input, { color: colorScheme === 'dark' ? '#fff' : '#000' }]}
          value={editedItem ? editedItem.city : ''}
          onChangeText={text => setEditedItem(editedItem ? { ...editedItem, city: text } : null)}
        />
      </>
    ) : (
      <View style={[styles.card, { backgroundColor: colorScheme === 'dark' ? '#000' : '#fff' }]}>
        <ThemedText style={styles.itemName}>Firstname: {item.firstName}</ThemedText>
        <ThemedText style={styles.itemName}>Lastname: {item.lastName}</ThemedText>
        <ThemedText style={styles.itemName}>City: {item.city}</ThemedText>
      </View>
    )
  );

  const displayItems: UserType[] = items.map(item => ({
    ...item,
    lastNamename: item.lastName,
  }));

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1 }}
    >
      <FlatList
        ListHeaderComponent={
          <View style={[styles.container, { backgroundColor: colorScheme === 'dark' ? '#000' : '#fff' }]}>
            <View style={styles.header}>
              <ThemedText style={styles.title}>Profile</ThemedText>
              <TouchableOpacity onPress={handleEditToggle} style={styles.editIcon}>
                <Image
                  source={colorScheme === 'dark' ? require('@/assets/images/crayonIconBlanc.png') : require('@/assets/images/crayonIcon.png')}
                  style={styles.SetingImage}
                />
              </TouchableOpacity>
            </View>
            <Image source={require('@/assets/images/image1.png')} style={styles.profileImage} />
          </View>
        }
        data={displayItems}
        renderItem={renderItem}
        keyExtractor={item => item.id.toString()}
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
                onPress={handleLogout}>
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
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