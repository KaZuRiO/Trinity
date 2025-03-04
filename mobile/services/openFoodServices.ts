import { base_url, bearer } from "@/constants/Index";
import { ProductType } from '@/constants/Types';

//GET ALL PRODUCT
export async function getProductWithBarcode(barcode: number): Promise<ProductType> {
  try {
    // const res = await fetch(`${base_url}/code/${barcode}`, {
    const res = await fetch(`${base_url}/code/123`, {
      method: "GET",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${bearer}`,
      },
    });
    return await res.json();
  } catch (error) {
    console.error("Error :", error);
    return Promise.reject(error);
  }
}