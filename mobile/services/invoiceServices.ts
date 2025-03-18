import { base_url } from '@/constants/Index';
import { InvoiceType } from '@/constants/Types';
import { api } from "@/services/baseServices";

export async function addProductToCart(orderId: number, productId: number, quantity: number) {
  try {
    return await api("invoices", { method: "POST", body: JSON.stringify({ orderId, productId, quantity }) });
  } catch (error) {
    console.error(`Error ${error}`);
    return Promise.reject(error);
  }
}

export async function changeQuantyProductCart(itemId: number, quantity: number) {
  try {
    return await api(`invoices/${itemId}`, { method: "PUT", body: JSON.stringify({ quantity }) });
  } catch (error) {
    console.error(`Error ${error}`);
    return Promise.reject(error);
  }
}

export async function deleteProductCart(itemId: number) {
  try {
    return await api(`invoices/${itemId}`, { method: "DELETE" });
  } catch (error) {
    console.error(`Error ${error}`);
    return Promise.reject(error);
  }
}
