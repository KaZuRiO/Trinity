// import React, { useEffect, useState } from "react";
// import { getProductWithBarcode } from "@/services/openFoodServices";
// import { ProductType } from "@/constants/Types";
// import { Text, View } from 'react-native';

// export default function test() {
//     const [productBarcode, setProductBarcode] = useState<ProductType[]>([]);  // Product data fetched with the barcode
  
//     useEffect(() => {
//       async function fetchData() {
//         // Fetch product details using the barcode data
//         const [resultProductBarcode] = await Promise.all([getProductWithBarcode()]); 
//         setProductBarcode(resultProductBarcode);
//       }
//       fetchData();
//     }, []);
  
//   return (
//     <View>
//       {
//         productBarcode.map((product, index) => {
//           return (
//             <Text key={index}>{product?.name}</Text> // Return the JSX element
//           );
//         })
//       }
//     </View>
     
//   )
// }
