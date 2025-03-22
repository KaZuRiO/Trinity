import { base_url } from "@/constants/Index";
import { InvoiceType, ProductType } from "@/constants/Types";
import { api } from "@/services/baseServices";
import { Cart } from "@/services/orderServices";

export async function addProductToCart(
  orderId: number,
  productId: number,
  quantity: number
) {
  try {
    return await api("invoices", {
      method: "POST",
      body: JSON.stringify({ orderId, productId, quantity }),
    });
  } catch (error) {
    console.error(`Error ${error}`);
    return Promise.reject(error);
  }
}

export async function changeQuantityProductCart(
  itemId: string,
  quantity: number
) {
  try {
    return await api(`invoices/${itemId}`, {
      method: "PUT",
      body: JSON.stringify({ quantity }),
    });
  } catch (error) {
    console.error(`Error ${error}`);
    return Promise.reject(error);
  }
}

export async function deleteProductCart(itemId: string) {
  try {
    return await api(`invoices/${itemId}`, { method: "DELETE" });
  } catch (error) {
    console.error(`Error ${error}`);
    return Promise.reject(error);
  }
}

export async function getProductCart(): Promise<InvoiceType[]> {
  try {
    let order = await Cart();
    if (order == null) {
      throw new Error("cart not found!");
    }

    let products = await api<InvoiceType[]>(`orders/${order.id}/products`);

    return products ?? [];
  } catch (error) {
    console.error(`Error ${error}`);
    return Promise.reject(error);
  }
}
