import React from "react";
import {
  Image,
  StyleSheet,
  TouchableOpacity,
  Button,
  Text,
  TextInput,
  View,
} from "react-native";
import { Link } from "expo-router";
import { router } from "expo-router";
import ParallaxScrollView from "@/components/ParallaxScrollView";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { useColorScheme } from "@/hooks/useColorScheme";
import { useSession } from "../app/context/AuthContext";

export default function Login() {
  const { signIn } = useSession();
  const [username, onChangeUsername] = React.useState("");
  const [password, onChangePassword] = React.useState("");
  const colorScheme = useColorScheme();

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#f0d44a", dark: "#a39031" }}
      headerImage={
        <Image
          style={styles.headerImage}
          source={require("@/assets/images/caisse.jpg")}
        />
      }
    >
      <ThemedView style={styles.titleContainer}></ThemedView>
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Username</ThemedText>
        <ThemedText>
          <TextInput
            editable
            onChangeText={onChangeUsername}
            value={username}
            placeholder="Tap here your username"
            keyboardType="default"
            placeholderTextColor={
              colorScheme === "dark" ? "#ffffff" : "#000000"
            }
            style={[styles.input, { color: colorScheme === 'dark' ? '#ffffff' : '#000000' }]}
            autoCapitalize="none"
          />
        </ThemedText>
      </ThemedView>
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Password</ThemedText>
        <ThemedText>
          <TextInput
            editable
            onChangeText={onChangePassword}
            value={password}
            placeholder="Tap here your password"
            keyboardType="default"
            textContentType="password"
            secureTextEntry={true}
            placeholderTextColor={
              colorScheme === "dark" ? "#ffffff" : "#000000"
            }
            autoCapitalize="none"
            style={[styles.input, { color: colorScheme === 'dark' ? '#ffffff' : '#000000' }]}
          />
        </ThemedText>
      </ThemedView>

      <View style={styles.containerButton}>
        {/* Button Log In */}
        <TouchableOpacity
          style={[
            styles.buttonlogin,
            { backgroundColor: colorScheme === "dark" ? "#ffffff" : "#000000" },
          ]}
        >
          <Text
            style={[
              styles.textStyle,
              { color: colorScheme === "dark" ? "#000000" : "#ffffff" },
            ]}
            onPress={() => {
              signIn(username, password);
            }}
          >
            Login
          </Text>
        </TouchableOpacity>
        {/* Button Register */}
        <TouchableOpacity
          style={[
            styles.buttonregister,
            { backgroundColor: colorScheme === "dark" ? "#000000" : "#ffffff" },
            { borderColor: colorScheme === "dark" ? "#ffffff" : "#000000" },
          ]}
        >
          <Link href="/register">
            <Text
              style={[
                styles.textStyle,
                { color: colorScheme === "dark" ? "#ffffff" : "#000000" },
              ]}
            >
              Register
            </Text>
          </Link>
        </TouchableOpacity>
      </View>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  stepContainerButton: {
    justifyContent: "center",
    alignContent: "center",
    alignItems: "center",
    alignSelf: "center",
    position: "relative",
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: "absolute",
  },
  headerImage: {
    height: "100%",
    width: "100%",
    left: 0,
    bottom: 0,
    position: "absolute",
  },
  containerButton: {
    flexDirection: "column",
    alignItems: "center",
  },
  buttonlogin: {
    borderRadius: 8,
    borderWidth: 1,
    padding: 10,
    margin: 5,
    elevation: 2,
    width: 90,
  },
  buttonregister: {
    borderRadius: 8,
    borderWidth: 1,
    padding: 10,
    margin: 5,
    elevation: 2,
    width: 90,
  },
  textStyle: {
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },
  input: {
    borderColor: "#757d77",
    paddingLeft: 10,
    height: 50,
    width: "100%",
    borderWidth: 1,
    borderRadius: 5,
  },
});
