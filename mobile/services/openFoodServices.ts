import { base_url,bearer  } from "@/constants/Index";
import { ProductType } from '@/constants/Types';

//GET ALL PRODUCT
export async function getProductWithBarcode(barcode:Number): Promise<ProductType> {
  try {
    const res = await fetch(`${base_url}/code/${barcode}`, {
      method: "GET",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${bearer}`,
      },
    });

    // if (!res.ok) {
    //   // If the response is not OK (e.g., 404 or 500), throw an error
    //    throw new Error(`${res.status}`);
    // }
    return await res.json();
  } catch (error) {
    console.error("Error :", error);
    return Promise.reject(error);
  }
}