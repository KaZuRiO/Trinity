import { CardData, CreateOrderResponse } from "@/constants/Types";
import { api } from "@/services/baseServices";


export const createOrder = async (data: CardData): Promise<CreateOrderResponse> => {
  try {

    const result = await api<any>("checkout/orders", { method: "POST" });
    console.log(result);
    return {
      id: result.id,
      status: result.status,
      links: result.links,
    };
  } catch (error) {
    console.error('Error creating order:', error);
    throw error;
  }
};

export const captureOrder = async (orderId: string) => {
  try {

    const result = await api<any>(`checkout/orders/${orderId}/capture`, { method: "POST" });
    return result;
  } catch (error) {
    console.error('Error capturing order:', error);
    throw error;
  }
};
