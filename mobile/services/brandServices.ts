import { base_url, bearer } from '@/constants/Index';
import { BrandType } from  '@/constants/Types';



//GET ALL BRAND
export async function getAllBrands(): Promise<BrandType[]>{
  try {
    const res = await fetch(`${base_url}/brands`, {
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

//GET ONE BRAND
export async function getBrand(brand_id:number): Promise<BrandType>{
  try {
    const res = await fetch(`${base_url}/brands/${brand_id}`,{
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

//ADD BRAND
export async function addBrand(data:object): Promise<BrandType>{
  try {
    const res = await fetch(`${base_url}/brand/`,{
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

//UPDATE BRAND
export async function updateBrand(brand_id:number, data:object): Promise<BrandType>{
  try {
    const res = await fetch(`${base_url}/brands/${brand_id}`,{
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

//DELETE BRAND    
export async function deletBrand(brand_id:number): Promise<BrandType>{
  try {
    const res = await fetch(`${base_url}/brands/${brand_id}`,{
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