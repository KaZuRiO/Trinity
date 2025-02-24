import { CameraView, CameraType, useCameraPermissions } from 'expo-camera';
import { useState } from 'react';
import { Modal, Button, Pressable, Alert, StyleSheet, Text, Image, TouchableOpacity, View } from 'react-native';
import { IconSymbol } from '@/components/ui/IconSymbol';
import { useColorScheme } from '@/hooks/useColorScheme';
import Slider from '@react-native-community/slider';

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
  const themeColor = useColorScheme();
  const [zoom, setZoom] = useState(0);



  if (!permission) {
    // Camera permissions are still loading.
    return <View />;
  }

  if (!permission.granted) {
    // Camera permissions are not granted yet.
    return (
      <View style={styles.container}>
        <Text style={styles.message}>We need your permission to show the camera</Text>
        <Button onPress={requestPermission} title="grant permission" />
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
          <View style={[styles.modalView, { backgroundColor: themeColor === 'dark' ? '#000000' : '#ffffff' }]}>
            <Image source={require('@/assets/images/image3.png')} style={styles.image} />
            <Text style={[styles.productName, { color: themeColor === 'dark' ? '#ffffff' : '#000000' }]}>{products.name}</Text>
            <Text style={[styles.productPrice, { color: themeColor === 'dark' ? '#ffffff' : '#000000' }]}>{products.price} €</Text>
            <Text style={[styles.productDesc, { color: themeColor === 'dark' ? '#ffffff' : '#000000' }]}>{products.nutritionalInfo}</Text>
            <Text style={[styles.modalText, { color: themeColor === 'dark' ? '#ffffff' : '#000000' }]}>Bar code with type {barCodeType} and data {barCodeData} has been scanned!</Text>
            <View style={styles.containerButton}>
              <TouchableOpacity
                style={styles.buttonClose}
                onPress={() => closeModal()}>
                <Text style={styles.textStyle}>Add Cart</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.buttonAddCart}
                onPress={() => closeModal()}>
                <Text style={styles.textStyle}>Close</Text>
              </TouchableOpacity>
            </View>

          </View>
        </View>
      </Modal>
      <CameraView
        style={styles.camera}
        facing={facing}
        zoom={zoom}
        autofocus='on'
        onBarcodeScanned={scanned ? undefined : openModal}>
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.buttonFlip} onPress={toggleCameraFacing}>
            <IconSymbol size={28} name="flipphone" color="#ffffff" />,
          </TouchableOpacity>
        </View>
        <View>
          <Slider
            style={{ width: 'auto', height: 40 }}
            minimumValue={0}
            maximumValue={1}
            minimumTrackTintColor="#FFFFFF"
            maximumTrackTintColor="#000000"
            onValueChange={(value)=>{setZoom(value)}}
          />
        </View>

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
  buttonContainer: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: 'transparent',
    margin: 64,
  },
  buttonFlip: {
    flex: 1,
    alignSelf: 'flex-end',
    alignItems: 'center',
  },

  containerView: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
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
    height: 500,
    width: 350,
  },
  buttonOpen: {
    backgroundColor: '#F194FF',
  },
  buttonClose: {
    backgroundColor: '#fcba03',
    borderRadius: 8,
    padding: 10,
    margin: 5,
    elevation: 2,
  },
  buttonAddCart: {
    backgroundColor: '#cc1d1d',
    borderRadius: 8,
    padding: 10,
    margin: 5,
    elevation: 2,
  },
  textStyle: {
    color: 'white',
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
  containerButton: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  image: {
    borderRadius: 8,
  },
});