import { base_url, bearer } from "@/constants/Index";
import { ProductType } from '@/constants/Types';

//GET ALL PRODUCT
export async function getProductWithBarcode(barcode: number): Promise<ProductType> {
  try {
    const res = await fetch(`${base_url}/code/${barcode}`, {
      method: "GET",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
    });
    return await res.json();
  } catch (error) {
    console.error("Error :", error);
    return Promise.reject(error);
  }
}