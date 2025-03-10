import { base_url } from '@/constants/Index';

// AUTHENTIFICATION LOGIN
export async function AuthLogin(credentials: {
  email: string;
  password: string;
}): Promise<boolean> {
  try {
    const res = await fetch(`${base_url}/Auth/login`, {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(credentials),
    });
    return res.ok;
  } catch (error) {
    console.error("Error :", error);
    return Promise.reject(error);
  }
}

// AUTHENTIFICATION LOGOUT
export async function AuthLogout(): Promise<boolean> {
  try {
    const res = await fetch(`${base_url}/Auth/logout`, {
      method: "POST",
      credentials: "include",
    });
    return res.ok;
  } catch (error) {
    console.error("Error :", error);
    return Promise.reject(error);
  }
}


// CHECK AUTHENTIFICATION
export async function AuthCheck(): Promise<boolean> {
  try {
    const res = await fetch(`${base_url}/Auth/check-token`, {
      method: "GET",
      credentials: "include",
    });
    return res.ok;
  } catch (error) {
    console.error("Error :", error);
    return Promise.reject(error);
  }
}
