import { base_url } from "@/constants/Index";
import { ProductType } from '@/constants/Types';
import { api } from "@/services/baseServices";

export async function allProducts(): Promise<ProductType[] | null> {
  try {
    return await api<ProductType[]>("products");
  } catch (error) {
    console.error(`Error: ${error}`);
    return Promise.reject(error);
  }
}

export async function product(id: number): Promise<ProductType | null> {
  try {
    return await api<ProductType>(`product/${id}`);
  } catch (error) {
    console.error(`Error: ${error}`);
    return Promise.reject(error);
  }
}

