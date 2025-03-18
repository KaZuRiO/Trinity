import { base_url } from '@/constants/Index';
import { BrandType } from '@/constants/Types';
import { api } from "@/services/baseServices";
//GET ALL BRAND
//

export async function allBrands(): Promise<BrandType[] | null> {
  try {
    return await api<BrandType[]>("brands");
  } catch (error) {
    console.error(`Error: ${error}`);
    return Promise.reject(error);
  }
}

export async function brand(id: number): Promise<BrandType | null> {
  try {
    return await api<BrandType>(`brands/${id}`);
  } catch (error) {
    console.error(`Error: ${error}`);
    return Promise.reject(error);
  }
}

