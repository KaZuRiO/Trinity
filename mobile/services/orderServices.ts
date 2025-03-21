import { base_url } from '@/constants/Index';
import { OrderType } from '@/constants/Types';
import { api } from "@/services/baseServices";


export async function OrdersHistory(): Promise<OrderType[] | null> {
  try {
    return await api<OrderType[]>("orders/me");
  } catch (error) {
    console.error(`Error: ${error}`);
    return Promise.reject(error);
  }
}

export async function Cart(): Promise<OrderType | null> {
  try {
    return await api<OrderType>("orders/me/cart");
  } catch (error) {
    console.error(`Error: ${error}`);
    return Promise.reject(error);
  }
}

