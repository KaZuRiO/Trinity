import { base_url, bearer } from '@/constants/Index';
import { UserType } from '@/constants/Types';

//GET ALL USER
export async function getAllUsers(): Promise<UserType[]> {
  try {
    const res = await fetch(`${base_url}/users`, {
      credentials: 'include',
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

//GET ONE USER
export async function getUser(user_id: number): Promise<UserType> {
  try {
    const res = await fetch(`${base_url}/users/${user_id}`, {
      method: "GET",
      credentials: 'include',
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

//ADD USER
export async function addUser(data: object): Promise<UserType> {
  try {
    const res = await fetch(`${base_url}/users/`, {
      method: "POST",
      credentials: 'include',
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

//UPDATE USER
export async function updateUser(user_id: number, data: object): Promise<UserType> {
  try {
    const res = await fetch(`${base_url}/users/${user_id}`, {
      method: "PUT",
      credentials: 'include',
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

//DELETE USER
export async function deleteUser(user_id: number) {
  try {
    const res = await fetch(`${base_url}/users/${user_id}`, {
      method: "DELETE",
      credentials: 'include',
      headers: {
        "Content-Type": "application/json",
      },
    });

  } catch (error) {
    console.error("Error :", error);
    return Promise.reject(error);
  }
}
