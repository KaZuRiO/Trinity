import { base_url, bearer } from '@/constants/index';
import { CategoryType } from  '@/types/index';



//GET ALL CATEGORIES
export async function getAllCategories(): Promise<CategoryType[]>{
  try {
    const res = await fetch(`${base_url}/categories`, {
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

//GET ONE CATEGORY
export async function getCategory(categorie_id:number): Promise<CategoryType>{
  try {
    const res = await fetch(`${base_url}/categories/${categorie_id}`, {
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

//ADD CATEGORY
export async function addCategory(data:object): Promise<CategoryType>{
  try {
    const res = await fetch(`${base_url}/categories/`,{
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

//UPDATE CATEGORY
export async function updateCategory(categorie_id:number, data:object): Promise<CategoryType>{
  try {
    const res = await fetch(`${base_url}/categories/${categorie_id}`,{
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

//DELETE CATEGORY    
export async function deleteCategory(categorie_id:number): Promise<CategoryType>{
  try {
    const res = await fetch(`${base_url}/categories/${categorie_id}`,{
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