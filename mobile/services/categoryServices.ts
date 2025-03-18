import { base_url } from '@/constants/Index';
import { CategoryType } from '@/constants/Types';
import { api } from "@/services/baseServices";

export async function allCategories(): Promise<CategoryType[] | null> {
  try {
    return await api<CategoryType[]>("categories");
  } catch (error) {
    console.error(`Error: ${error}`);
    return Promise.reject(error);
  }
}

export async function category(id: number): Promise<CategoryType | null> {
  try {
    return await api<CategoryType>(`categories/${id}`);
  } catch (error) {
    console.error(`Error: ${error}`);
    return Promise.reject(error);
  }
}

