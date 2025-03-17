import { Text } from "react-native";
import { Redirect, Stack } from "expo-router";

import { useSession } from "../context/AuthContext";

export default function AppLayout() {
  const { session, isLoading } = useSession();

  if (isLoading) {
    return <Text>Loading...</Text>;
  }

  if (!session) {
    console.log("Pas de sessions");
    return <Redirect href="/login" />;
  }

  console.log("Session en place :", session);

  return <Stack />;
}
