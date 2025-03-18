import { base_url } from "@/constants/Index";
import { UserType } from "@/constants/Types";
import { api } from "@/services/baseServices";

export async function myInformation(): Promise<UserType | null> {
  try {
    return await api<UserType>("users/me");
  } catch (error) {
    console.error(`Error: ${error}`);
    return Promise.reject(error);
  }
}

export async function updateMyInformation(
  data: UserType
): Promise<UserType | null> {
  try {
    console.log(data);
    return await api<UserType>("users/me", {
      method: "PUT",
      body: JSON.stringify(data),
    });
  } catch (error) {
    console.error(`Error: ${error}`);
    return Promise.reject(error);
  }
}

export async function deleteMyAccount(): Promise<UserType | null> {
  try {
    return await api<UserType>("users/me", { method: "DELETE" });
  } catch (error) {
    console.error(`Error: ${error}`);
    return Promise.reject(error);
  }
}
