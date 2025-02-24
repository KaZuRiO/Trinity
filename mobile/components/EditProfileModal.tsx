import React, { useState } from 'react';
import { View, Text, StyleSheet, Modal, TextInput, TouchableOpacity } from 'react-native';

export default function EditProfileModal({ visible, item, onSave, onCancel }: { visible: boolean, item: any, onSave: (item: any) => void, onCancel: () => void }) {
  const [editedItem, setEditedItem] = useState(item);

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
        <View style={styles.modalView}>
          <Text style={styles.modalTitle}>Modifier les informations</Text>
          <TextInput
            style={styles.input}
            placeholder="Firstname"
            value={editedItem.firstname}
            onChangeText={text => setEditedItem({ ...editedItem, firstname: text })}
          />
          <TextInput
            style={styles.input}
            placeholder="Lastname"
            value={editedItem.name}
            onChangeText={text => setEditedItem({ ...editedItem, name: text })}
          />
          <TextInput
            style={styles.input}
            placeholder="Age"
            value={String(editedItem.age)}
            onChangeText={text => setEditedItem({ ...editedItem, age: Number(text) })}
            keyboardType="numeric"
          />
          <TextInput
            style={styles.input}
            placeholder="Sex"
            value={editedItem.sex}
            onChangeText={text => setEditedItem({ ...editedItem, sex: text })}
          />
          <TextInput
            style={styles.input}
            placeholder="City"
            value={editedItem.city}
            onChangeText={text => setEditedItem({ ...editedItem, city: text })}
          />
          <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
            <Text style={styles.saveButtonText}>Save</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.cancelButton} onPress={onCancel}>
            <Text style={styles.cancelButtonText}>Cancel</Text>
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
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 8,
    marginBottom: 16,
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
    backgroundColor: '#000000',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 16,
  },
  cancelButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
  },
});
