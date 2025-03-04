import { base_url, bearer } from "@/constants/Index";
import { ProductType } from '@/constants/Types';

//GET ALL PRODUCT
export async function getAllProducts(): Promise<ProductType[]> {
  try {
    const res = await fetch(`${base_url}/products`, {
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
    });

    return await res.json();
  } catch (error) {
    console.error("Error :", error);
    return Promise.reject(error);
  }
}

//GET ONE PRODUCT
export async function getProduct(product_id: number): Promise<ProductType> {
  try {
    const res = await fetch(`${base_url}/products/${product_id}`, {
      method: "GET",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
    });
    return await res.json();
  } catch (error) {
    console.error("Error :", error);
    return Promise.reject(error);
  }
}

//ADD PRODUCT
export async function addProduct(data: object): Promise<ProductType> {
  try {
    const res = await fetch(`${base_url}/products/`, {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    return await res.json();
  } catch (error) {
    console.error("Error :", error);
    return Promise.reject(error);
  }
}

//UPDATE PRODUCT
export async function updateProduct(
  product_id: number,
  data: object
): Promise<ProductType> {
  try {
    const res = await fetch(`${base_url}/products/${product_id}`, {
      method: "PUT",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    return await res.json();
  } catch (error) {
    console.error("Error :", error);
    return Promise.reject(error);
  }
}

//DELETE PRODUCT
export async function deleteProduct(product_id: number) {
  try {
    const res = await fetch(`${base_url}/products/${product_id}`, {
      method: "DELETE",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
    });
  } catch (error) {
    console.error("Error :", error);
    return Promise.reject(error);
  }
}

//
export async function addApiProduct(product_name: string) {
  try {
    const res = await fetch(`${base_url}/search/${product_name}`, {
      method: "GET",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
    });
  } catch (error) {
    console.error("Error :", error);
    return Promise.reject(error);
  }
}
