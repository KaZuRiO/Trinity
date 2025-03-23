import React, { useEffect, useState } from "react";
import { CameraView, CameraType, useCameraPermissions } from 'expo-camera';
import { Modal, ActivityIndicator, TextInput, StyleSheet, Text, Image, TouchableOpacity, View, Platform } from 'react-native';
import { IconSymbol } from '@/components/ui/IconSymbol';
import { useColorScheme } from '@/hooks/useColorScheme';
import Slider from '@react-native-community/slider';
import { Link } from 'expo-router';
import { getProductWithBarcode } from "@/services/openFoodServices";
import { ProductType } from "@/constants/Types";
import { addProductToCart } from "@/services/invoiceServices";
import { Cart } from "@/services/orderServices";
import { useFocusEffect } from '@react-navigation/native';

export default function Scan() {
  const [facing, setFacing] = useState<CameraType>('back');  // Camera position (front/back)
  const [permission, requestPermission] = useCameraPermissions();  // Camera permission hook
  const [scanned, setScanned] = useState(false);  // Whether a barcode has been scanned
  const [modalVisible, setModalVisible] = useState(false);  // Modal visibility state
  const [barCodeType, setBarCodeType] = useState('');  // Barcode type state
  const [barCodeData, setBarCodeData] = useState(null);  // Barcode data state
  const [zoom, setZoom] = useState(0);  // Zoom level of the camera
  const [quantity, setQuantity] = useState(1);  // Product quantity in the modal
  const colorScheme = useColorScheme();  // Hook to manage light/dark color scheme
  const [productBarcode, setProductBarcode] = useState<ProductType | null>();  // Product data fetched with the barcode
  const [error, setError] = useState<string | null>(null);

  useFocusEffect(
    React.useCallback(() => {
      if (barCodeData != null) {
        fetchScanData();
      }
    }, [barCodeData])
  );

  async function fetchScanData() {
    try {
      const resultProductBarcode = await getProductWithBarcode(barCodeData);
      setProductBarcode(resultProductBarcode);
      setError(null); // Reset any previous errors
    } catch (err: any) {
      // Handle error and update error state
      setError(err.message);
      setScanned(false);
    }
  }

  const handleAddInvoice = async (data: ProductType, quantity: number) => {
    let order = await Cart();
    if (order != undefined || order != null) {
      try {
        await addProductToCart(order!.id, data.id, quantity);
        closeModal()
      } catch (err: any) {
        console.log(err)
      }
    }
  };
  // Open the modal when a barcode is scanned
  const openModal = ({ type, data }: any) => {
    setScanned(true);
    setModalVisible(true);
    setBarCodeType(type);
    setBarCodeData(data);
  };

  // Close the modal
  const closeModal = () => {
    setScanned(false);
    setModalVisible(false);
  };

  // Toggle camera facing (front/back)
  function toggleCameraFacing() {
    setFacing(current => (current === 'back' ? 'front' : 'back'));
  }

  // Camera permission check
  if (!permission) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>  // If permission is still being requested, do nothing
    );
  }

  if (!permission.granted) {
    // If permission is not granted, ask the user to grant permission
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

  return (
    <View style={styles.container}>

      {error || productBarcode == null ? (
        //Modal Product not found
        <Modal
          animationType="slide"
          transparent={true}
          visible={modalVisible}
          onRequestClose={() => closeModal()}>
          <View style={styles.containerView}>
            <View style={[styles.modalErrorView, { backgroundColor: colorScheme === 'dark' ? '#000000' : '#ffffff' }]}>
              <Text style={[styles.textStyle, { color: colorScheme === 'dark' ? '#ffffff' : '#000000' }]}>Product Not Found</Text>

              {/* Action buttons in the modal */}
              <View style={styles.containerButton}>
                <TouchableOpacity
                  style={[styles.buttonClose, { backgroundColor: colorScheme === 'dark' ? '#000000' : '#ffffff' }]}
                  onPress={() => { closeModal() }}>
                  <Text style={[styles.textStyle, { color: colorScheme === 'dark' ? '#ffffff' : '#000000' }]}>Close</Text>
                </TouchableOpacity>
              </View>
            </View>

          </View>
        </Modal>
      ) : (
        //Modal to display product information
        <Modal
          animationType="slide"
          transparent={true}
          visible={modalVisible}
          onRequestClose={() => closeModal()}>
          <View style={styles.containerView}>
            <View style={[styles.modalView, { backgroundColor: colorScheme === 'dark' ? '#000000' : '#ffffff' }]}>
              {/* Picture */}
              <Image source={{ uri: productBarcode?.picture }} style={styles.image} />
              {/* Name */}
              <Text style={[styles.productName, { color: colorScheme === 'dark' ? '#ffffff' : '#000000' }]}>{productBarcode?.name ? productBarcode.name : 'Unnamed product'}</Text>
              {/* Quantity controls View (increase/decrease) */}
              <View style={styles.quantityContainer}>
                <TouchableOpacity onPress={() => setQuantity(prevquantity => Math.max(1, prevquantity - 1))}
                  style={[styles.decreaseButton, { backgroundColor: colorScheme === 'dark' ? '#000000' : '#ffffff' }]}>
                  <Text style={[styles.textStyle, { color: colorScheme === 'dark' ? '#ffffff' : '#000000' }]}>-</Text>
                </TouchableOpacity>
                <TextInput
                  editable
                  keyboardType='number-pad'
                  value={String(quantity)}
                  onChange={(e) => setQuantity(parseInt(e.nativeEvent.text, 10) || 1)}
                  placeholderTextColor={colorScheme === 'dark' ? '#ffffff' : '#000000'}
                  style={[styles.inputquantity, { color: colorScheme === 'dark' ? '#ffffff' : '#000000' }]}
                />
                <TouchableOpacity onPress={() => setQuantity(quantity + 1)}
                  style={[styles.increaseButton, { backgroundColor: colorScheme === 'dark' ? '#000000' : '#ffffff' }]}>
                  <Text style={[styles.textStyle, { color: colorScheme === 'dark' ? '#ffffff' : '#000000' }]}>+</Text>
                </TouchableOpacity>
              </View>
              {/* Price */}
              <Text style={[styles.productPrice, { color: colorScheme === 'dark' ? '#ffffff' : '#000000' }]}>{productBarcode?.price ? productBarcode.price : 0} €</Text>
              {/* Brand Name */}
              <Text style={[styles.productPrice, { color: colorScheme === 'dark' ? '#ffffff' : '#000000' }]}>{productBarcode?.brand?.libelle ? productBarcode.brand.libelle : 'No Brand'}</Text>
              {/* Brand Name */}
              <Text style={[styles.productPrice, { color: colorScheme === 'dark' ? '#ffffff' : '#000000' }]}>{productBarcode?.category?.libelle ? productBarcode.category.libelle : 'Uncategories'}</Text>
              {/* Nutritional Information */}
              <Text style={[styles.productDesc, { color: colorScheme === 'dark' ? '#ffffff' : '#000000' }]}>{productBarcode?.nutritionalInfo}</Text>

              {/* Action buttons in the modal */}
              <View style={styles.containerButton}>
                {/* Button Add to Cart */}
                <TouchableOpacity
                  style={[styles.buttonAddCart, { backgroundColor: colorScheme === 'dark' ? '#ffffff' : '#000000' }]}
                  onPress={() => { handleAddInvoice(productBarcode!, quantity), setQuantity(1) }}>
                  <Link href="/cart">
                    <Text style={[styles.textStyle, { color: colorScheme === 'dark' ? '#000000' : '#ffffff' }]}>Add Cart</Text>
                  </Link>
                </TouchableOpacity>
                {/* Button Close Modal */}
                <TouchableOpacity
                  style={[styles.buttonClose, { backgroundColor: colorScheme === 'dark' ? '#000000' : '#ffffff' }]}
                  onPress={() => { closeModal(), setQuantity(1) }}>
                  <Text style={[styles.textStyle, { color: colorScheme === 'dark' ? '#ffffff' : '#000000' }]}>Close</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      )}
      {/* Camera view */}
      <CameraView
        style={styles.camera}
        facing={facing}
        zoom={zoom}
        autofocus='off'
        onBarcodeScanned={scanned ? undefined : openModal}
        barcodeScannerSettings={{
          barcodeTypes: ["ean13", "ean8", "upc_e", "upc_a", "codabar"],
        }}>

        {/* Button to flip the camera facing (front/back) */}
        <TouchableOpacity style={styles.buttonFlip} onPress={toggleCameraFacing}>
          <IconSymbol size={28} name='flipphone' color='#ffffff' />
        </TouchableOpacity>
        
        {/* Button to refresh scanner */}
        <TouchableOpacity style={styles.buttonRefresh} onPress={()=>setScanned(false)}>
          <IconSymbol size={28} name='arrow.2.circlepath' color='#ffffff' />
        </TouchableOpacity>

        {/* Slider to adjust zoom */}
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

// Styles for the components
const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center' },
  message: { textAlign: 'center', paddingBottom: 10 },
  camera: { flex: 1 },
  buttonRefresh: { flex: 1, margin: 27, alignSelf: 'flex-end', justifyContent: 'flex-end', alignItems: 'center', alignContent: 'flex-end' },
  buttonFlip: { flex: 1, margin: 27, marginTop:50,alignSelf: 'flex-end', justifyContent: 'flex-start', alignItems: 'center', alignContent: 'flex-end' },
  containerView: { flex: 1, justifyContent: 'flex-start', alignItems: 'center', marginTop: Platform.OS === 'ios' ? 50 : 0, padding: 0 },
  modalView: { margin: 20, borderRadius: 20, borderWidth: 1, borderColor: '#757d77', paddingHorizontal: 5, paddingVertical: 10, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.25, shadowRadius: 4, elevation: 5, height: 570, width: 350, },
  modalErrorView: { margin: 20, borderRadius: 20, borderWidth: 1, borderColor: '#757d77', padding: 35, alignItems: 'center', justifyContent: 'space-between', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.25, shadowRadius: 4, elevation: 5, height: 550, width: 350, },
  modalScrollViewContent: { paddingBottom: 20 },
  buttonPermission: { backgroundColor: '#a7aba8', borderRadius: 8, opacity: 20, padding: 10, margin: 5, elevation: 2, },
  buttonClose: { borderWidth: 1, borderRadius: 8, padding: 10, margin: 5, elevation: 2, },
  containerButton: { flexDirection: "row", justifyContent: "space-between", },
  buttonAddCart: { borderRadius: 8, borderWidth: 1, padding: 10, margin: 5, elevation: 2, },
  textStyle: { fontSize: 16, fontWeight: 'bold', textAlign: 'center', },
  modalText: { marginBottom: 15, textAlign: 'center', },
  productName: { fontSize: 18, fontWeight: "600", marginBottom: 13, },
  productDesc: { fontSize: 16, marginBottom: 13, },
  productPrice: { fontSize: 16, marginBottom: 13, },
  image: { borderRadius: 8, marginBottom: 20, height: 120, width: 120, },
  slyder: { width: 'auto', height: 40, marginHorizontal: 20, marginBottom: Platform.OS === 'ios' ? 100 : 0 },
  textContainer: { alignSelf: 'center', marginBottom: 50, borderBottomColor: '#a9081c', borderBottomWidth: 2, },
  buttonContainer: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 50, },
  quantityContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  quantityText: { fontWeight: 'bold', textAlign: 'center', padding: 10, width: 50 },
  decreaseButton: { borderRadius: 8, borderWidth: 1, justifyContent: 'center', margin: 5, elevation: 2, width: 35, height: 35, },
  increaseButton: { borderRadius: 8, borderWidth: 1, justifyContent: 'center', margin: 5, elevation: 2, width: 35, height: 35, },
  inputquantity: { fontWeight: 'bold', textAlign: 'center', padding: 10, width: 'auto' }
});