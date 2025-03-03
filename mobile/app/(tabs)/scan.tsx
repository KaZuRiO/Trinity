import { CameraView, CameraType, useCameraPermissions } from 'expo-camera';
import { useState } from 'react';
import { Modal, Button, Pressable, Alert, TextInput, StyleSheet, Text, Image, TouchableOpacity, View, Platform } from 'react-native';
import { IconSymbol } from '@/components/ui/IconSymbol';
import { useColorScheme } from '@/hooks/useColorScheme';
import Slider from '@react-native-community/slider';
import { Link } from 'expo-router';

const products =
{
  id: 1,
  name: "Nutella",
  price: 0.09,
  nutritionalInfo: "Huile de palme pas mal",
  quantityInStock: 100,
  category: {
    id: 1,
    libelle: "Chocolat",
    products: [],
  },
  brand: {
    id: 1,
    libelle: "Nutella",
    products: [],
  },
  barcode: "1234567890123",
  picture:
    "https://ciss-imagearticle.s3.fr-par.scw.cloud/747049/149964/big_1_20250717.jpg",
}
export default function Scan() {
  const [facing, setFacing] = useState<CameraType>('back');
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [barCodeType, setBarCodeType] = useState(false);
  const [barCodeData, setBarCodeData] = useState(false);
  const [zoom, setZoom] = useState(0);
  const [count, setCount] = useState(1);
  const colorScheme = useColorScheme();


  if (!permission) {
    // Camera permissions are still loading.
    return <View />;
  }

  if (!permission.granted) {
    // Camera permissions are not granted yet.
    return (
      <View style={styles.container}>
        <Text style={styles.message}>We need your permission to show the camera</Text>
        <TouchableOpacity
          style={styles.buttonPermission}
          onPress={requestPermission}>
          <Text style={styles.textStyle}>GRANT PERMISSION</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const openModal = ({ type, data }: any) => {
    setScanned(true)
    setModalVisible(true)
    setBarCodeType(type)
    setBarCodeData(data)
  }
  const closeModal = () => {
    setScanned(false)
    setModalVisible(false)

  }
  function toggleCameraFacing() {
    setFacing(current => (current === 'back' ? 'front' : 'back'));
  }

  return (
    <View style={styles.container}>
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          closeModal()
        }}>
        <View style={styles.containerView}>
          <View style={[styles.modalView, { backgroundColor: colorScheme === 'dark' ? '#000000' : '#ffffff' }]}>
            <Image source={require('@/assets/images/image3.png')} style={styles.image} />
            <Text style={[styles.productName, { color: colorScheme === 'dark' ? '#ffffff' : '#000000' }]}>{products.name}</Text>
            <View style={styles.countContainer}>
              <TouchableOpacity onPress={() => setCount(prevCount => Math.max(1, prevCount - 1))}
                style={[styles.decreaseButton, { backgroundColor: colorScheme === 'dark' ? '#000000' : '#ffffff' }, { borderColor: colorScheme === 'dark' ? '#ffffff' : '#000000' }]}>
                <Text style={[styles.textStyle, { color: colorScheme === 'dark' ? '#ffffff' : '#000000' }]}>-</Text>
              </TouchableOpacity>
              <TextInput
                editable
                keyboardType='number-pad'
                value={String(count)}
                onChange={(e) => setCount(parseInt(e.nativeEvent.text, 10) || 1)}
                placeholderTextColor={colorScheme === 'dark' ? '#ffffff' : '#000000'}
                style={[styles.inputCount, { color: colorScheme === 'dark' ? '#ffffff' : '#000000' }]}
              />
              <TouchableOpacity onPress={() => setCount(count + 1)}
                style={[styles.increaseButton, { backgroundColor: colorScheme === 'dark' ? '#000000' : '#ffffff' }, { borderColor: colorScheme === 'dark' ? '#ffffff' : '#000000' }]}>
                <Text style={[styles.textStyle, { color: colorScheme === 'dark' ? '#ffffff' : '#000000' }]}>+</Text>
              </TouchableOpacity>
            </View>
            <Text style={[styles.productPrice, { color: colorScheme === 'dark' ? '#ffffff' : '#000000' }]}>{products.price} €</Text>
            <Text style={[styles.productDesc, { color: colorScheme === 'dark' ? '#ffffff' : '#000000' }]}>{products.nutritionalInfo}</Text>
            <Text style={[styles.modalText, { color: colorScheme === 'dark' ? '#ffffff' : '#000000' }]}>Bar code with type {barCodeType} and data {barCodeData} has been scanned!</Text>

            <View style={styles.containerButton}>
              {/* Button Add to Cart */}
              <TouchableOpacity
                style={[styles.buttonAddCart, { backgroundColor: colorScheme === 'dark' ? '#ffffff' : '#000000' }]}
                onPress={() => { closeModal(), setCount(1) }}>
                <Link href="/cart">
                  <Text style={[styles.textStyle, { color: colorScheme === 'dark' ? '#000000' : '#ffffff' }]}>Add Cart</Text>
                </Link>
              </TouchableOpacity>
              {/* Button Close Modal */}
              <TouchableOpacity
                style={[styles.buttonClose, { backgroundColor: colorScheme === 'dark' ? '#000000' : '#ffffff' }, { borderColor: colorScheme === 'dark' ? '#ffffff' : '#000000' }]}
                onPress={() => { closeModal(), setCount(1) }}>
                <Text style={[styles.textStyle, { color: colorScheme === 'dark' ? '#ffffff' : '#000000' }]}>Close</Text>
              </TouchableOpacity>
            </View>

          </View>
        </View>
      </Modal>
      <CameraView
        style={styles.camera}
        facing={facing}
        zoom={zoom}
        autofocus='off'
        onBarcodeScanned={scanned ? undefined : openModal}>
        <TouchableOpacity style={styles.buttonFlip} onPress={toggleCameraFacing}>
          <IconSymbol size={28} name='flipphone' color='#ffffff' />
        </TouchableOpacity>
        <Slider
          style={styles.slyder}
          minimumValue={0}
          maximumValue={1}
          minimumTrackTintColor="#FFFFFF"
          maximumTrackTintColor="#000000"
          onValueChange={(value) => { setZoom(value) }}
        />
      </CameraView>
    </View>

  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  message: {
    textAlign: 'center',
    paddingBottom: 10,
  },
  camera: {
    flex: 1,
  },
  buttonFlip: {
    flex: 1,
    margin: 27,
    alignSelf: 'flex-end',
    justifyContent: 'flex-end',
    alignItems: 'center',
    alignContent: 'flex-end',

  },
  containerView: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    marginTop: Platform.OS === 'ios' ? 50 : 0,
  },
  modalView: {
    margin: 20,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#757d77',
    padding: 35,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    height: 550,
    width: 350,
  },
  buttonPermission: {
    backgroundColor: '#a7aba8',
    borderRadius: 8,
    opacity: 20,
    padding: 10,
    margin: 5,
    elevation: 2,
  },
  buttonClose: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    margin: 5,
    elevation: 2,
  },
  containerButton: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  buttonAddCart: {
    borderRadius: 8,
    borderWidth: 1,
    padding: 10,
    margin: 5,
    elevation: 2,
  },
  textStyle: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  modalText: {
    marginBottom: 15,
    textAlign: 'center',
  },
  productName: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 13,
  },
  productDesc: {
    fontSize: 16,
    marginBottom: 13,
  },
  productPrice: {
    fontSize: 16,
    marginBottom: 13,
  },

  image: {
    borderRadius: 8,
    marginBottom: 20,
    height: 120,
    width: 120,
  },
  slyder: {
    width: 'auto',
    height: 40,
    marginHorizontal: 20,
    marginBottom: Platform.OS === 'ios' ? 100 : 0
  },
  textContainer: {
    alignSelf: 'center',
    marginBottom: 50,
    borderBottomColor: '#a9081c',
    borderBottomWidth: 2,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 50,
  },
  countContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12
  },
  countText: {
    fontWeight: 'bold',
    textAlign: 'center',
    padding: 10,
    width: 50

  },
  decreaseButton: {
    borderRadius: 8,
    borderWidth: 1,
    justifyContent: 'center',
    margin: 5,
    elevation: 2,
    width: 35,
    height: 35,
  },
  increaseButton: {
    borderRadius: 8,
    borderWidth: 1,
    justifyContent: 'center',
    margin: 5,
    elevation: 2,
    width: 35,
    height: 35,
  },
  inputCount: {
    fontWeight: 'bold',
    textAlign: 'center',
    padding: 10,
    width: 'auto'
  }
});