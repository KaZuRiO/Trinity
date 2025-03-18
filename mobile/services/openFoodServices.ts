import { ProductType } from '@/constants/Types';
import { api } from "@/services/baseServices";

//GET A PRODUCT WITH A BARCODE
export async function getProductWithBarcode(barcode:Number): Promise<ProductType|null> {
  try {
    return await api<ProductType>(`/code/${barcode}`);
  } catch (error) {
    console.error(`Error: ${error}`);
    return Promise.reject(error);
  }
}