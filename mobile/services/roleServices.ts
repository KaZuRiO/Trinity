import { base_url,bearer } from '@/constants/Index';
import { RoleType } from  '@/constants/Types';


//GET ALL ROLE
export async function getAllRoles(): Promise<RoleType[]>{
  try {
    const res = await fetch(`${base_url}/roles`, {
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


//GET ONE ROLE
export async function getRole(role_id:number): Promise<RoleType>{
  try {
    const res = await fetch(`${base_url}/roles/${role_id}`,{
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

//ADD ROLE
export async function addRole(data:object): Promise<RoleType> {
  try {
    const res = await fetch(`${base_url}/roles/`,{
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

//UPDATE ROLE
export async function updateRole(role_id:number, data:object): Promise<RoleType>{
  try {
    const res = await fetch(`${base_url}/roles/${role_id}`,{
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

//DELETE ROLE    
export async function deleteRole(role_id:number): Promise<RoleType>{
  try {
    const res = await fetch(`${base_url}/roles/${role_id}`,{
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
