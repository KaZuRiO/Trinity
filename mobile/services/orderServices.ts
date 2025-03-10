import { base_url, bearer } from '@/constants/index';
import { OrderType } from  '@/types/index';


//GET ALL ORDER
export async function getAllOrders(): Promise<OrderType[]>{
  try {
    const res = await fetch(`${base_url}/orders`, {
        method: 'GET',
        credentials: 'include',
        headers: {
          "Content-Type": "application/json",
        },
      }
    )
    return await res.json()
  } catch (error) {
      console.error("Error :", error);
      return Promise.reject(error); ;
  }
}


//GET ONE ORDER
export async function getOrder(order_id:number): Promise<OrderType>{
  try {
    const res = await fetch(`${base_url}/orders/${order_id}`,{
      method: 'GET',
      credentials: 'include',
        headers: {
          "Content-Type": "application/json",
        },
      }
    )
    return await res.json()

  } catch (error) {
      console.error("Error :", error);
      return Promise.reject(error); ;
  }
}

//ADD ORDER
export async function addOrder(data:object): Promise<OrderType> {
  try {
    const res = await fetch(`${base_url}/orders/`,{
        method: 'POST',
        credentials: 'include',
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data)
      }
    )
    return await res.json();

  } catch (error) {
      console.error("Error :", error);
      return Promise.reject(error); ;
  }
}

//UPDATE ORDER
export async function updateOrder(order_id:number, data:object): Promise<OrderType>{
  try {
    const res = await fetch(`${base_url}/orders/${order_id}`,{
        method: 'PUT',
        credentials: 'include',
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data)
      }
    )
    return await res.json();
      
  } catch (error) {
      console.error("Error :", error);
      return Promise.reject(error); ;
  }
}

//DELETE ORDER    
export async function deleteOrder(order_id:number): Promise<OrderType>{
  try {
    const res = await fetch(`${base_url}/orders/${order_id}`,{
        method: 'DELETE',
        credentials: 'include',
        headers: {
          "Content-Type": "application/json",
        },
      }
    )
    return await res.json()

  } catch (error) {
      console.error("Error :", error);
      return Promise.reject(error); ;
  }
}
