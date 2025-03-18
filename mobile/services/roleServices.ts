import { base_url } from '@/constants/Index';
import { RoleType } from '@/constants/Types';
import { api } from "@/services/baseServices";

export async function allProducts(): Promise<RoleType[] | null> {
  try {
    return await api<RoleType[]>("roles");
  } catch (error) {
    console.error(`Error: ${error}`);
    return Promise.reject(error);
  }
}

export async function product(id: number): Promise<RoleType | null> {
  try {
    return await api<RoleType>(`roles/${id}`);
  } catch (error) {
    console.error(`Error: ${error}`);
    return Promise.reject(error);
  }
}

