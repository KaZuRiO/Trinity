import { CardData, CreateOrderResponse } from "@/constants/Types";

//const API_URL = 'http://labcorentin.ddns.net:8888';
const API_URL = 'http://192.168.1.97:8888';
export const createOrder = async (data: CardData): Promise<CreateOrderResponse> => {
  try {
    const response = await fetch(`${API_URL}/checkout/orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const result = await response.json();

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
    const response = await fetch(`${API_URL}/checkout/orders/${orderId}/capture`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error capturing order:', error);
    throw error;
  }
};
