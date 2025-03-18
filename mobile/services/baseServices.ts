import { base_url } from "@/constants/Index";
import { useSession } from "@/app/context/AuthContext";
import * as SecureStore from "expo-secure-store";

/*
 * Ne trouvant pas le type que je dois mettre pour les options du fetch
 * j'ai décidé de mettre any, c'est plus simple
 * Je resterais sur du js classique mdr
 */
export async function api<T>(
  url: string,
  options: any = {}
): Promise<T | null> {
  options.credentials = "include";
  options.headers = {};
  options.headers["Content-Type"] = "application/json";
  const token = SecureStore.getItem("token");
  options.headers["Authorization"] = `Bearer ${token}`;
  let response = await fetch(`${base_url}/${url}`, options);
  console.log(response);

  let data = null;
  if (response.ok)
    try {
      data = await response.json();
    } catch (error) {
      console.log(`Convert dans la fonction api: ${error}`);
    }
  return data;
}
