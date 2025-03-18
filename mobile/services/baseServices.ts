import { base_url } from '@/constants/Index';

/*
 * Ne trouvant pas le type que je dois mettre pour les options du fetch
 * j'ai décidé de mettre any, c'est plus simple
 * Je resterais sur du js classique mdr
 */
export async function api<T>(url: string, options: any = {}): Promise<T | null> {

  options.credentials = "include";
  options.headers["Content-Type"] = "application/json";
  let response = await fetch(`${base_url}/${url}`, options);

  let data = null;
  if (response.ok)
    data = await response.json();
  return data;
}
