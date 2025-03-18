import React, { useEffect, useState } from "react";
import { Modal, Text, Image, StyleSheet, TouchableOpacity, View, Platform } from 'react-native';
import { useColorScheme } from '@/hooks/useColorScheme';

export default function ScanErrorModal(errorMessage: any) {
  const [modalVisible, setModalVisible] = useState(true);  // Modal visibility state
  const colorScheme = useColorScheme();  // Hook to manage light/dark color scheme

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={modalVisible}
      onRequestClose={() => setModalVisible(false)}>
      <View style={styles.containerView}>
        <Text>{errorMessage}</Text>
        <View style={[styles.modalView, { backgroundColor: colorScheme === 'dark' ? '#000000' : '#ffffff' }]}>
        
          {/* Action buttons in the modal */}
          <View style={styles.containerButton}>
            <TouchableOpacity
              style={[styles.buttonClose, { backgroundColor: colorScheme === 'dark' ? '#000000' : '#ffffff' }]}
        onPress={() => { setModalVisible(false) }}>
              <Text style={[styles.textStyle, { color: colorScheme === 'dark' ? '#ffffff' : '#000000' }]}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>

      </View>
    </Modal>
  )
}

const styles = StyleSheet.create({
  container: {flex: 1,justifyContent: 'center'},
  message: {textAlign: 'center',paddingBottom: 10},
  camera: {flex: 1},
  buttonFlip: {flex: 1,margin: 27,alignSelf: 'flex-end',justifyContent: 'flex-end',alignItems: 'center',alignContent: 'flex-end'},
  containerView: {flex: 1,justifyContent: 'flex-start',alignItems: 'center',marginTop: Platform.OS === 'ios' ? 50 : 0,},
  modalView: {margin: 20,borderRadius: 20,borderWidth: 1,borderColor: '#757d77',padding: 35,alignItems: 'center',shadowColor: '#000',shadowOffset: {  width: 0,  height: 2},shadowOpacity: 0.25,shadowRadius: 4,elevation: 5,height: 550,width: 350,},
  buttonPermission: {backgroundColor: '#a7aba8',borderRadius: 8,opacity: 20,padding: 10,margin: 5,elevation: 2,},
  buttonClose: {borderWidth: 1,borderRadius: 8,padding: 10,margin: 5,elevation: 2,},
  containerButton: {flexDirection: "row",justifyContent: "space-between",},
  buttonAddCart: {borderRadius: 8,borderWidth: 1,padding: 10,margin: 5,elevation: 2,},
  textStyle: {fontSize: 16,fontWeight: 'bold',textAlign: 'center',},
  modalText: {marginBottom: 15,textAlign: 'center',},
  productName: {fontSize: 18,fontWeight: "600",marginBottom: 13,},
  productDesc: {fontSize: 16,marginBottom: 13,},
  productPrice: {fontSize: 16,marginBottom: 13,},
  image: {borderRadius: 8,marginBottom: 20,height: 120,width: 120,},
  slyder: {width: 'auto',height: 40,marginHorizontal: 20,marginBottom: Platform.OS === 'ios' ? 100 : 0},
  textContainer: {alignSelf: 'center',marginBottom: 50,borderBottomColor: '#a9081c',borderBottomWidth: 2,},
  buttonContainer: {flexDirection: 'row',justifyContent: 'space-between',marginBottom: 50,},
  quantityContainer: {flexDirection: 'row',alignItems: 'center',marginBottom: 12},
  quantityText: {fontWeight: 'bold',textAlign: 'center',padding: 10,width: 50},
  decreaseButton: {borderRadius: 8,borderWidth: 1,justifyContent: 'center',margin: 5,elevation: 2,width: 35,height: 35,},
  increaseButton: {borderRadius: 8,borderWidth: 1,justifyContent: 'center',margin: 5,elevation: 2,width: 35,height: 35,},
  inputquantity: {fontWeight: 'bold',textAlign: 'center',padding: 10,width: 'auto'}
});