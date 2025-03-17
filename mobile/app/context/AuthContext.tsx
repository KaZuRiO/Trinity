import { useContext, createContext, type PropsWithChildren } from "react";
import { useStorageState } from "../hooks/StorageHook";
import axios from "axios";
import * as SecureStore from "expo-secure-store";
import { router } from "expo-router";

const AuthContext = createContext<{
  signIn: (email: string, password: string) => void;
  signOut: () => void;
  session?: string | null;
  isLoading: boolean;
}>({
  signIn: () => null,
  signOut: () => null,
  session: null,
  isLoading: false,
});

// This hook can be used to access the user info.
export function useSession() {
  const value = useContext(AuthContext);
  if (process.env.NODE_ENV !== "production") {
    if (!value) {
      throw new Error("useSession must be wrapped in a <SessionProvider />");
    }
  }

  return value;
}

export function SessionProvider({ children }: PropsWithChildren) {
  const [[isLoading, session], setSession] = useStorageState("session");

  return (
    <AuthContext.Provider
      value={{
        signIn: async (email: string, password: string) => {
          try {
            const response = await axios.post(
              "http://labcorentin.ddns.net:8888/auth/login",
              {
                email: email,
                password: password,
              }
            );

            if (response) {
              // Remplacer par le vrai token jwt qui sera contenu dans response.data
              const token = "ffezfezfezfezfezfzvezzvez";

              await SecureStore.setItemAsync("token", token);
              console.log("session mise");

              setSession(token);

              router.push("/cart");
            }
          } catch (error) {
            console.error("Login error", error);
          }
        },
        signOut: async () => {
          setSession(null);
          await SecureStore.deleteItemAsync("token");
          router.replace("/login");
        },
        session,
        isLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
