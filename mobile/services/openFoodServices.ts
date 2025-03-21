import { ProductType } from '@/constants/Types';
import { api } from "@/services/baseServices";

//GET A PRODUCT WITH A BARCODE
export async function getProductWithBarcode(barcode:number|null): Promise<ProductType|null> {
  try {
    return await api<ProductType>(`code/${barcode}`);
  } catch (error) {
    console.error(`Error: ${error}`);
    return Promise.reject(error);
  }
}