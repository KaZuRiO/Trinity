import React, { useState } from 'react';
import { useColorScheme } from 'react-native';
import { View, Text, StyleSheet, Modal, TextInput, TouchableOpacity } from 'react-native';
import { ThemedText } from '@/components/ThemedText';

export default function EditProfileModal({ visible, item, onSave, onCancel }: { visible: boolean, item: any, onSave: (item: any) => void, onCancel: () => void }) {
  const [editedItem, setEditedItem] = useState(item);
  const colorScheme = useColorScheme();

  const handleSave = () => {
    onSave(editedItem);
  };

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onCancel}
    >
      <View style={styles.modalContainer}>
        <View style={[styles.modalView, { backgroundColor: colorScheme === 'dark' ? '#000' : '#fff' }]}>
          <ThemedText style={styles.TextTitle}>Modifier les informations</ThemedText>
          <TextInput
            style={[styles.input, { backgroundColor: colorScheme === 'dark' ? '#000' : '#fff', color: colorScheme === 'dark' ? '#fff' : '#000' }]}
            placeholder="Firstname"
            placeholderTextColor={colorScheme === 'dark' ? '#888' : '#ccc'}
            value={editedItem.firstname}
            onChangeText={text => setEditedItem({ ...editedItem, firstname: text })}
          />
          <TextInput
            style={[styles.input, { backgroundColor: colorScheme === 'dark' ? '#000' : '#fff', color: colorScheme === 'dark' ? '#fff' : '#000' }]}
            placeholder="Lastname"
            placeholderTextColor={colorScheme === 'dark' ? '#888' : '#ccc'}
            value={editedItem.name}
            onChangeText={text => setEditedItem({ ...editedItem, name: text })}
          />
          <TextInput
            style={[styles.input, { backgroundColor: colorScheme === 'dark' ? '#000' : '#fff', color: colorScheme === 'dark' ? '#fff' : '#000' }]}
            placeholder="Age"
            placeholderTextColor={colorScheme === 'dark' ? '#888' : '#ccc'}
            value={String(editedItem.age)}
            onChangeText={text => setEditedItem({ ...editedItem, age: Number(text) })}
            keyboardType="numeric"
          />
          <TextInput
            style={[styles.input, { backgroundColor: colorScheme === 'dark' ? '#000' : '#fff', color: colorScheme === 'dark' ? '#fff' : '#000' }]}
            placeholder="Sex"
            placeholderTextColor={colorScheme === 'dark' ? '#888' : '#ccc'}
            value={editedItem.sex}
            onChangeText={text => setEditedItem({ ...editedItem, sex: text })}
          />
          <TextInput
            style={[styles.input, { backgroundColor: colorScheme === 'dark' ? '#000' : '#fff', color: colorScheme === 'dark' ? '#fff' : '#000' }]}
            placeholder="City"
            placeholderTextColor={colorScheme === 'dark' ? '#888' : '#ccc'}
            value={editedItem.city}
            onChangeText={text => setEditedItem({ ...editedItem, city: text })}
          />
          <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
            <Text style={styles.saveButtonText}>Save</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.cancelButtonText} onPress={onCancel}>
            <Text style={styles.saveButtonText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalView: {
    width: '80%',
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 5,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  input: {
    borderColor: '#757d77',
    paddingLeft: 10,
    marginBottom: 10,
    height: 50,
    width: "100%",
    borderWidth: 1,
    borderRadius: 5,
  },
  saveButton: {
    backgroundColor: '#fcba03',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 16,
  },
  saveButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  cancelButton: {
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 16,
  },
  TextTitle: {
    fontSize: 20,
    fontWeight: 'bold', 
  },
  cancelButtonText: {
    backgroundColor: '#cc1d1d',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 16,
  },
});
